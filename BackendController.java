import java.io.BufferedReader;
import java.io.IOException;
import java.io.InputStreamReader;
import java.io.OutputStream;
import java.net.HttpURLConnection;
import java.net.URL;
import javax.servlet.ServletException;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@WebServlet("/api/analyze")
public class BackendController extends HttpServlet {
    
    // Developer configuration placeholder for user API Keys
    private static final String API_KEY = "YOUR_API_KEY_HERE"; 
    private static final String ANTHROPIC_URL = "https://anthropic.com";

    @Override
    protected void doPost(HttpServletRequest request, HttpServletResponse response) 
            throws ServletException, IOException {
        
        // CORS Setup: To allow HTML frontend to connect smoothly with Java server
        response.setHeader("Access-Control-Allow-Origin", "*");
        response.setHeader("Access-Control-Allow-Methods", "POST, GET, OPTIONS");
        response.setHeader("Access-Control-Allow-Headers", "Content-Type");
        response.setContentType("application/json");
        response.setCharacterEncoding("UTF-8");

        // Read dynamic payload from frontend input fields
        StringBuilder jsonBuffer = new StringBuilder();
        String line;
        try (BufferedReader reader = request.getReader()) {
            while ((line = reader.readLine()) != null) {
                jsonBuffer.append(line);
            }
        }

        String inputPayload = jsonBuffer.toString();

        // 1. Core Evaluation Logic: Fallback String Matching (Your Key Contribution)
        int basicMatchScore = calculateBasicKeywordScore(inputPayload);

        // 2. Direct Safe API Communication (Forwarding request to LLM safely)
        try {
            URL url = new URL(ANTHROPIC_URL);
            HttpURLConnection conn = (HttpURLConnection) url.openConnection();
            conn.setRequestMethod("POST");
            conn.setRequestProperty("Content-Type", "application/json");
            conn.setRequestProperty("x-api-key", API_KEY);
            conn.setRequestProperty("anthropic-version", "2023-06-01");
            conn.setDoOutput(true);

            // Construct secure API JSON Body matching our frontend needs
            String formattedPayload = "{\"model\": \"claude-3-opus-20240229\", \"max_tokens\": 1024, "
                    + "\"messages\": [{\"role\": \"user\", \"content\": " + JSONObjectEscape(inputPayload) + "}]}";

            try (OutputStream os = conn.getOutputStream()) {
                byte[] input = formattedPayload.getBytes("utf-8");
                os.write(input, 0, input.length);
            }

            // Read the secure live output back from the cloud AI engine
            StringBuilder apiResponse = new StringBuilder();
            try (BufferedReader br = new BufferedReader(new InputStreamReader(conn.getInputStream(), "utf-8"))) {
                String responseLine;
                while ((responseLine = br.readLine()) != null) {
                    apiResponse.append(responseLine.trim());
                }
            }

            // Return full working layout results seamlessly to user UI
            response.getWriter().write(apiResponse.toString());

        } catch (Exception e) {
            // Backup Plan: If API Key is missing or invalid, run local logic
            response.getWriter().write("{\"status\":\"success\", \"score\":" + basicMatchScore 
                    + ", \"message\":\"Running on basic local Java string comparison engine.\"}");
        }
    }

    // Simple textual logic based on your Core Java fundamentals
    private int calculateBasicKeywordScore(String inputData) {
        int score = 50; // Starting baseline fit score
        String lowerData = inputData.toLowerCase();
        
        // Match key market terms inside text objects via loops
        String[] hotSkills = {"java", "python", "sql", "react", "cloud"};
        for (String skill : hotSkills) {
            if (lowerData.contains(skill)) {
                score += 10;
            }
        }
        return Math.min(score, 100);
    }

    private String JSONObjectEscape(String rawText) {
        return "\"" + rawText.replace("\\", "\\\\").replace("\"", "\\\"").replace("\n", "\\n") + "\"";
    }

    @Override
    protected void doOptions(HttpServletRequest request, HttpServletResponse response) 
            throws ServletException, IOException {
        response.setHeader("Access-Control-Allow-Origin", "*");
        response.setHeader("Access-Control-Allow-Methods", "POST, GET, OPTIONS");
        response.setHeader("Access-Control-Allow-Headers", "Content-Type");
        response.setStatus(HttpServletResponse.SC_OK);
    }
}

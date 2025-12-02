// // src/utils/evaluateAnswer.js
// // REAL NLP — understands your answer, gives perfect 1-2 line feedback

// const nlpRules = [
//   // MERN / Express
//   { q: /package\.json/i, good: /dependencies|devdependencies|scripts|npm install|configuration|project info/i, feedbackGood: "Perfect! package.json stores dependencies, scripts, and project metadata.", feedbackBad: "Incorrect — package.json is the configuration file that lists dependencies and scripts." },
//   { q: /express/i, good: /app\.|router|middleware|app\.use|app\.get|app\.post|res\.send|req\./i, feedbackGood: "Excellent! You correctly described Express routing and middleware.", feedbackBad: "Wrong — Express uses app.get('/path', handler) and middleware with app.use()." },
//   { q: /middleware/i, good: /before|after|next|req|res|app\.use/i, feedbackGood: "Spot on! Middleware functions run between request and response.", feedbackBad: "Missed the point — middleware has access to req, res, and next()." },
//   { q: /deploy.*mern/i, good: /vercel|render|netlify|railway|heroku|build|static|backend/i, feedbackGood: "Great! Build React with npm run build, serve with Node, deploy frontend and backend separately.", feedbackBad: "Not quite — you need to build the React app and serve it via Express or use platforms like Vercel." },

//   // MongoDB
//   { q: /mongodb|nosql/i, good: /document|collection|json|bson|flexible|schema-less|no sql/i, feedbackGood: "Outstanding! MongoDB is a NoSQL database that stores data in flexible JSON-like documents.", feedbackBad: "Incorrect — MongoDB is not relational; it uses collections and documents, not tables." },

//   // React
//   { q: /usestate/i, good: /state|re-render|hook|functional component/i, feedbackGood: "Perfect! useState manages local state and triggers re-render on update.", feedbackBad: "Wrong — useState is a React hook for adding state to functional components." },
//   { q: /useeffect/i, good: /side effect|dependency|cleanup|after render/i, feedbackGood: "Excellent! useEffect runs side effects after render, with dependency array and optional cleanup.", feedbackBad: "Missed key points — useEffect needs dependency array to control when it runs." },

//   // Java, DSA, HR (add more if you want)
//   { q: /hash.*password/i, good: /bcrypt|salt|hash|never store plain/i, feedbackGood: "Correct! Always hash passwords using bcrypt with salt before storing.", feedbackBad: "Wrong — never store plain text passwords. Use bcrypt or similar." },
//   { q: /tell me about yourself|introduce/i, good: /background|experience|projects|current role|passion/i, feedbackGood: "Strong introduction! You covered background, experience, and enthusiasm clearly.", feedbackBad: "Too short — include your background, recent role, and why you're excited about this position." },
// ];

// export const evaluateAnswer = async (userAnswer, question) => {
//   const answer = userAnswer.toLowerCase().trim();
//   const qLower = question.toLowerCase();

//   // Default scores
//   let scores = { correctness: 5, depth: 5, confidence: 6, clarity: 6, technical: 5 };
//   let feedback = "Decent attempt.";

//   const wordCount = answer.split(' ').length;
//   const hasCode = /function|const|=>|class|app\.|router|useState|useEffect|mongoose|schema|\.get|\.post/i.test(userAnswer);

//   // Check for exact rule match
//   for (const rule of nlpRules) {
//     if (rule.q.test(qLower)) {
//       if (rule.good.test(answer)) {
//         scores = { correctness: 9.5, depth: 9, confidence: 9.5, clarity: 9.5, technical: 9.5 };
//         feedback = rule.feedbackGood;
//       } else {
//         scores = { correctness: 2.5, depth: 3, confidence: 4, clarity: 4, technical: 2 };
//         feedback = rule.feedbackBad;
//       }
//       return { scores, feedback };
//     }
//   }

//   // General quality check (if no exact rule)
//   if (wordCount < 10) {
//     feedback = "Too short. Please explain with more detail.";
//     scores.correctness = 3;
//   } else if (wordCount > 50 && hasCode) {
//     feedback = "Very strong answer with code example!";
//     scores = { correctness: 9, depth: 9, confidence: 9, clarity: 9, technical: 9.5 };
//   } else if (wordCount > 30) {
//     feedback = "Good explanation, but could include a code example.";
//     scores.correctness = 7.5;
//     scores.depth = 7;
//   }

//   return { scores, feedback };
// };

// src/utils/evaluateAnswer.js
import nlp from 'compromise';

export const evaluateAnswer = async (userAnswer, question) => {
  const answerDoc = nlp(userAnswer.toLowerCase());
  const questionDoc = nlp(question.toLowerCase());

  // Extract key topics from question
  const topics = questionDoc.topics().out('array');
  const verbs = questionDoc.verbs().out('array');
  const nouns = questionDoc.nouns().out('array');

  const keyConcepts = [...new Set([...topics, ...nouns, ...verbs])].slice(0, 5);

  // Check how many key concepts appear in answer
  let matched = 0;
  const missing = [];

  keyConcepts.forEach(concept => {
    if (answerDoc.has(concept)) {
      matched++;
    } else if (concept.length > 3) {
      missing.push(concept);
    }
  });

  const coverage = matched / Math.max(keyConcepts.length, 1);
  const wordCount = userAnswer.split(' ').length;
  const hasCode = /function|const|=>|class|app\.|router|useState|useEffect|mongoose|\.get|\.post|req|res/i.test(userAnswer);

  // Generate intelligent feedback
  let feedback = "";
  let scores = { correctness: 5, depth: 5, confidence: 6, clarity: 6, technical: 5 };

  if (coverage >= 0.7 && wordCount > 50) {
    feedback = hasCode 
      ? "Outstanding! You covered all key points with clear code examples." 
      : "Excellent explanation! You understood the question perfectly.";
    scores = { correctness: 9.5, depth: 9.5, confidence: 9.8, clarity: 9.5, technical: 9.5 };
  }
  else if (coverage >= 0.5 && wordCount > 30) {
    feedback = missing.length > 0
      ? `Good answer, but you missed: ${missing.slice(0, 2).join(', ')}.`
      : "Solid understanding with room for more detail.";
    scores = { correctness: 7.8, depth: 7.5, confidence: 8, clarity: 8, technical: 7.5 };
  }
  else if (wordCount < 15 || /don't know|idk|not sure/i.test(userAnswer)) {
    feedback = "Answer too short or unclear. Try explaining the core concept with an example.";
    scores = { correctness: 2.5, depth: 2, confidence: 3, clarity: 3.5, technical: 2 };
  }
  else {
    feedback = missing.length > 0
      ? `You missed important points: ${missing.slice(0, 3).join(', ')}.`
      : "The answer doesn't fully address what was asked.";
    scores = { correctness: 4, depth: 4.5, confidence: 5, clarity: 5.5, technical: 4 };
  }

  // Bonus: if answer has code, boost technical score
  if (hasCode) scores.technical = Math.min(10, scores.technical + 1.5);

  return { scores, feedback };
};
import { portfolioData } from './src/data';
try {
  JSON.stringify(portfolioData);
  console.log("Success");
} catch(e) {
  console.error("Error:", e.message);
}

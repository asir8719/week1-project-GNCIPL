import express from "express"
import morgan from "morgan"
// const router = express.Router();
 
const app = express();
 
//buit-in middleware
app.use(express.json());
app.use(express.urlencoded({
  extended: true
}));
app.use(morgan("dev"))
 
// app.use(express.static(path.join(_dirname, 'public')));
 
// app.post('/submit-form', (req, res) => {
//   console.log('Form data:', req.body);
//   res.send(`recieved from data: ${req.body.username}`); 
// });
 
app.get('/', (req, res) => {
  res.send('hello world')
});
 
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`server is running on http://localhost:${PORT}`);
});
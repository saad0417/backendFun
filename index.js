require('dotenv').config()
const express = require("express")

const app = express()

const port = 4000 // so now we are not using this port 

const githubData = {
  "login": "saad0417",
  "id": 194146064,
  "node_id": "U_kgDOC5JvEA",
  "avatar_url": "https://avatars.githubusercontent.com/u/194146064?v=4",
  "gravatar_id": "",
  "url": "https://api.github.com/users/saad0417",
  "html_url": "https://github.com/saad0417",
  "followers_url": "https://api.github.com/users/saad0417/followers",
  "following_url": "https://api.github.com/users/saad0417/following{/other_user}",
  "gists_url": "https://api.github.com/users/saad0417/gists{/gist_id}",
  "starred_url": "https://api.github.com/users/saad0417/starred{/owner}{/repo}",
  "subscriptions_url": "https://api.github.com/users/saad0417/subscriptions",
  "organizations_url": "https://api.github.com/users/saad0417/orgs",
  "repos_url": "https://api.github.com/users/saad0417/repos",
  "events_url": "https://api.github.com/users/saad0417/events{/privacy}",
  "received_events_url": "https://api.github.com/users/saad0417/received_events",
  "type": "User",
  "user_view_type": "public",
  "site_admin": false,
  "name": "Saad Akhtar",
  "company": null,
  "blog": "",
  "location": null,
  "email": null,
  "hireable": null,
  "bio": "SE Student @SuperiorUniversityLahore | React.js | C++ | Java | Building real-world projects in web dev, OOP & databases",
  "twitter_username": null,
  "public_repos": 11,
  "public_gists": 0,
  "followers": 0,
  "following": 0,
  "created_at": "2025-01-07T19:07:52Z",
  "updated_at": "2026-05-16T18:42:07Z"
}

app.get('/', (req,res) => {
    res.send("Hello World!")
})

app.get('/instagram', (req,res) => {
    res.send("saad.akhtar_80")
})

app.get('/shop', (req,res) => {
    res.send('<h1>Please Login to Shop with Saad</h1>');
    
})

app.get('/youtube', (req,res) => {
    res.send('<h2> Hello my name is Saad Akhtar! </h2>');
})

app.get('/mydata', (req,res) => {
    res.json(githubData)
})

app.listen(process.env.PORT, (req,res) => {
    console.log(`App is listening on port ${process.env.PORT}`);
    
})
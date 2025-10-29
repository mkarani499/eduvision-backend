// src/App.js
import React, { useState } from "react";
import { register, login, getVideos } from "./services/api";

function App(){
  const [view, setView] = useState("home"); // home|register|login|videos
  const [token, setToken] = useState(localStorage.getItem("token") || "");
  const [user, setUser] = useState(null);
  const [videos, setVideos] = useState([]);

  async function handleRegister(e){
    e.preventDefault();
    const name = e.target.name.value;
    const email = e.target.email.value;
    const password = e.target.password.value;
    const res = await register({name,email,password});
    if(res.token){ localStorage.setItem("token", res.token); setToken(res.token); setUser(res.user); setView("videos"); }
    else alert(res.msg || "Registration failed");
  }

  async function handleLogin(e){
    e.preventDefault();
    const email = e.target.email.value;
    const password = e.target.password.value;
    const res = await login({email,password});
    if(res.token){ localStorage.setItem("token", res.token); setToken(res.token); setUser(res.user); setView("videos"); }
    else alert(res.msg || "Login failed");
  }

  async function loadVideos(){
    if(!token){ alert("You must be logged in"); return; }
    const res = await getVideos(token);
    if(res.videos) setVideos(res.videos);
    else alert(res.msg || "Could not load videos");
  }

  return (
    <div style={{fontFamily:"Arial, sans-serif", padding:"1rem"}}>
      <header style={{display:"flex", justifyContent:"space-between", alignItems:"center"}}>
        <h2>EduVision</h2>
        <div>
          {!token ? (
            <>
              <button onClick={()=>setView("register")}>Register</button>
              <button onClick={()=>setView("login")}>Login</button>
            </>
          ) : (
            <>
              <button onClick={()=>{ setView("videos"); loadVideos(); }}>Videos</button>
              <button onClick={()=>{ localStorage.removeItem("token"); setToken(""); setView("home"); }}>Logout</button>
            </>
          )}
        </div>
      </header>

      <main style={{marginTop:20}}>
        {view === "home" && (
          <>
            <h3>Welcome — try registering or logging in</h3>
            <p>This is Stage 1. After login you can view protected video list.</p>
          </>
        )}

        {view === "register" && (
          <form onSubmit={handleRegister}>
            <h3>Register</h3>
            <input name="name" placeholder="Name" required /><br/>
            <input name="email" type="email" placeholder="Email" required /><br/>
            <input name="password" type="password" placeholder="Password" required /><br/>
            <button type="submit">Create account</button>
          </form>
        )}

        {view === "login" && (
          <form onSubmit={handleLogin}>
            <h3>Login</h3>
            <input name="email" type="email" placeholder="Email" required /><br/>
            <input name="password" type="password" placeholder="Password" required /><br/>
            <button type="submit">Login</button>
          </form>
        )}

        {view === "videos" && (
          <div>
            <h3>Protected videos</h3>
            <button onClick={loadVideos}>Load videos</button>
            <ul>
              {videos.map(v => (
                <li key={v.id}>
                  <strong>{v.title}</strong>
                  <div>URL: {v.src}</div>
                </li>
              ))}
            </ul>
            <p>Stage 1 returns metadata only; file streaming & payment come next.</p>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;

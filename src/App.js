import React, { useState, useEffect } from "react";
import { gapi } from "gapi-script";

const CLIENT_ID = "Fill Your CLIENT ID"; // Your Google Client ID
const API_KEY = "Fill your API KEY"; // Replace with your actual API Key
const SCOPES = "Fill your Scopes";

function App() {
  const [gapiLoaded, setGapiLoaded] = useState(false);
  const [isSignedIn, setIsSignedIn] = useState(false);  
  const [files, setFiles] = useState([]);

  useEffect(() => {
    function start() {
      gapi.client
        .init({
          apiKey: API_KEY,
          clientId: CLIENT_ID,
          scope: SCOPES,
          discoveryDocs: ["https://www.googleapis.com/discovery/v1/apis/drive/v3/rest"],
        })
        .then(() => {
          setGapiLoaded(true);
          setIsSignedIn(gapi.auth2.getAuthInstance().isSignedIn.get());
          gapi.auth2.getAuthInstance().isSignedIn.listen(setIsSignedIn);
        });
    }

    gapi.load("client:auth2", start);
  }, []);

  const signIn = () => {
    gapi.auth2.getAuthInstance().signIn();
  };

  const signOut = () => {
    gapi.auth2.getAuthInstance().signOut();
  };

  const listFiles = () => {
    gapi.client.drive.files
      .list({
        q: "mimeType contains 'image/'", // Fetch only images (PNG, JPG, etc.)
        pageSize: 100, // Adjust as needed
        fields: "files(id, name, mimeType)",
      })
      .then((response) => {
        setFiles(response.result.files);
      })
      .catch((error) => {
        console.error("Error fetching files:", error);
      });
  };
  
  

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Google Drive API with React</h1>
      {gapiLoaded ? (
        isSignedIn ? (
          <>
            <button onClick={signOut}>Sign Out</button>
            <button onClick={listFiles} style={{ marginLeft: "10px" }}>List Files</button>
            <ul>
              {files.map((file) => (
                <li key={file.id}>{file.name}</li>
              ))}
            </ul>
          </>
        ) : (
          <button onClick={signIn}>Sign In with Google</button>
        )
      ) : (
        <p>Loading...</p>
      )}
    </div>
  );
}


export default App;

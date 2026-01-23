# React + TypeScript + Vite + Tailwind

Basic starter app.  
Dark mode.  

## OAuth2 Token Revocation  

`.env` includes a variable `VITE_OAUTH2_REVOKE`  
Must be set to true, with the [Thighthat](https://github.com/igorbalden/thighthat) Golang Api Server,  
to use this feature.  
  
When this frontend is used with the Node Api Server included in this repo,  
the `VITE_OAUTH2_REVOKE` variable must be set to false,  
as this server does not support token revocation.  

self.addEventListener("install", event =>{
    console.log("Service Worker instaladi");
  });

self.addEventListener("activate", event => {
    console.log("Service Worker ativado");
    });

self.addEventListener("fetch", event => {

});


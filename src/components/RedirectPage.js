import React, { useEffect } from "react";
import { useParams } from "react-router-dom";

function RedirectPage() {
  const { shortcode } = useParams();

  useEffect(() => {
    let storedUrls = JSON.parse(localStorage.getItem("shortUrls") || "[]");
    let url = storedUrls.find(u => u.shortcode === shortcode);

    if (url && Date.now() < url.expiry) {
      
      url.clicks += 1;
      localStorage.setItem("shortUrls", JSON.stringify(storedUrls));
      window.location.href = url.longUrl;
    } else {
      alert("Link expired or not found!");
      window.location.href = "/";
    }
  }, [shortcode]);

  return <p>Redirecting...</p>;
}

export default RedirectPage;

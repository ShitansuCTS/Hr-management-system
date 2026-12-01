"use client";

import React, { useState } from "react";

function getInitials(name) {
  const nameParts = name?.trim().split(/\s+/).filter(Boolean) || [];
  const firstInitial = nameParts[0]?.[0] || "";
  const surnameInitial = nameParts.length > 1 ? nameParts[nameParts.length - 1][0] : "";

  return `${firstInitial}${surnameInitial}`.toUpperCase() || "U";
}

const ProfileImageWithInitials = ({
  src,
  name,
  className = "avatar-image",
  imageClassName = "img-fluid",
  style = {},
}) => {
  const [loadedSource, setLoadedSource] = useState(null);
  const [failedSource, setFailedSource] = useState(null);
  const imageAvailable = Boolean(src) && failedSource !== src;
  const imageLoaded = imageAvailable && loadedSource === src;

  return (
    <div
      className={className}
      role="img"
      aria-label={`${name || "User"} profile image`}
      style={{
        position: "relative",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        overflow: "hidden",
        borderRadius: "50%",
        backgroundColor: "#e9eef8",
        color: "#3156d3",
        fontSize: "13px",
        fontWeight: 600,
        ...style,
      }}
    >
      {!imageLoaded && <span aria-hidden="true">{getInitials(name)}</span>}
      {imageAvailable && (
        <img
          src={src}
          alt=""
          className={imageClassName}
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
            visibility: imageLoaded ? "visible" : "hidden",
          }}
          onLoad={() => setLoadedSource(src)}
          onError={() => setFailedSource(src)}
        />
      )}
    </div>
  );
};

export default ProfileImageWithInitials;

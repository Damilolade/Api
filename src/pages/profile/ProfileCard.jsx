  import React from "react"

const ProfileCard = ({image, name, githubUrl, func}) => {
    const styles = {
        card: {
            border: '1px solid #ccc',
            borderRadius: '8px', 
            padding: '16px',
            maxWidth: '300px',
            textAlign: 'center',
            boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)',
        },
        image: {
            height: '100px',
            width: '100px',
            borderRadius: '50%',
            objectFit: 'cover',
            marginBottom: '16px',
        }
    }
  return (
    <div style={styles.card} onClick={func}>
        <img style={styles.image} src={image ||"https://avatars.githubusercontent.com/u/1?v=4"} 
        alt="Profile" />
        <h2>{name || "John Doe"}</h2>
        <a href={githubUrl || "https://github.com/john-doe"}>GitHub</a>
    </div>
  )
}

export default ProfileCard
  import { useEffect, useState} from 'react'
import { useParams } from 'react-router-dom'

const ProfileDetails = () => {
    const { username } = useParams();
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    const fetchUserDetails = async () => {
        const apiUrl = `https://api.github.com/users/${username}`;
        try {
           setLoading(true);
           const response = await fetch(apiUrl);
           const data = await response.json();
           setUser(data);
           setLoading(false);
        } catch (error) {
            console.error("Error fetching user details:", error);
           setLoading(false);
        } finally {
           setLoading(false); 
        }
    }

    useEffect(() => {
        fetchUserDetails();
    }, [username]);

  return (
    <div className='container mt-5'>
        {loading ? (
            <p>Loading user details...</p>
        ) : user ? (
            <div>
                <h1 className='text-primary'>{user.login}'s Profile</h1>
                <img src={user.avatar_url} alt={user.login} width="150" />
                <p><strong>Name:</strong> {user.name || 'N/A'}</p>
                <p><strong>Bio:</strong> {user.bio || 'N/A'}</p>
                <p><strong>Location:</strong> {user.location || 'N/A'}</p>
                <p><strong>Public Repos:</strong> {user.public_repos}</p>
                <a href={user.html_url} target="_blank" rel="noopener noreferrer">View on GitHub</a>
            </div>
        ) : (
            <p>User not found.</p>
        )}
    </div>
  )   
}

export default ProfileDetails
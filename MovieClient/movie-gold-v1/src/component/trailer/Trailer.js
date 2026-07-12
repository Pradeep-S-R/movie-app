import { useParams } from 'react-router-dom';
import React from 'react';
import './Trailer.css';

const Trailer = () => {
    let params = useParams();
    let key = params.ytTrailerId;

    return (
        <div className="react-player-container">
            {(key != null && key !== "") ? (
                <iframe
                    title="Movie Trailer"
                    /* 🛠️ Added parameters to make it look much cleaner and cinematic */
                    src={`https://www.youtube.com/embed/${key}?autoplay=1&controls=1&modestbranding=1&rel=0&iv_load_policy=3`}
                    width="100%"
                    height="100%"
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                    className="native-iframe-player"
                />
            ) : (
                <h2 style={{ color: 'white' }}>Trailer Not Found</h2>
            )}
        </div>
    )
}

export default Trailer;
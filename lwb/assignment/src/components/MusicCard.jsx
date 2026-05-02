function MusicCard({ title, artist, cover }) {
    return (
      <div style={{
        width: '220px',
        padding: '16px',
        borderRadius: '20px',
        backgroundColor: 'rgb(222, 239, 212)',
        boxShadow: '0 4px 12px rgba(0, 0, 0, 0.12)',
        margin: '16px'
      }}>
        <img src={cover} alt={title} style={{
            width: '100%',
            borderRadius: '14px'
          }}
        />
  
        <h2 style={{
          fontSize: '18px',
          margin: '12px 0 4px'
        }}>
          {title}
        </h2>
  
        <p style={{
          color: '#666',
          margin: '0 0 8px'
        }}>
          {artist}
        </p>
      </div>
    );
  }
  
  export default MusicCard;

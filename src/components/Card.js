function Card({ title }) {
  return (
    <div style={{
      background: 'white',
      padding: '10px',
      borderRadius: '5px',
      boxShadow: '0 1px 3px rgba(0,0,0,0.2)',
      marginBottom: '10px'
    }}>
      {title}
    </div>
  );
}

export default Card;

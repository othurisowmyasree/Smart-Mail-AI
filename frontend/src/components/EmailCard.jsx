function EmailCard({ subject, sender }) {
  return (
    <div
      style={{
        border: "1px solid #ddd",
        padding: "15px",
        margin: "10px",
        borderRadius: "10px"
      }}
    >
      <h3>{subject}</h3>
      <p>{sender}</p>
    </div>
  );
}

export default EmailCard;
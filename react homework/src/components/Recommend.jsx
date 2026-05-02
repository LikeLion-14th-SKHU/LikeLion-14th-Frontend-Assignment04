function RecommendCard({ item }) {
  return (
    <div className="recommend-card">
      <span className="category">{item.category}</span>
      <h3>{item.title}</h3>
      <p>{item.des}</p>
      <p>{item.des2}</p>
      <p>{item.link}</p>
      <p>{item.link2}</p>
    </div>
  );
}

export default RecommendCard;
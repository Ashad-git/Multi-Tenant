
const EmptyState = ({ message }) => (
  <div className="empty-state">
    <div className="empty-state-icon">📭</div>
    <p className="empty-state-message">{message}</p>
  </div>
);

export default EmptyState;
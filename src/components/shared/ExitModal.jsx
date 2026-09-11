import React from 'react';

export default function ExitModal({ onConfirm, onCancel }) {
  return (
    <div className="modal-backdrop animate-fade-in">
      <div className="glass-card modal-content animate-pop">
        <div className="modal-icon">🏠</div>
        <h3 className="modal-title">Return to Home?</h3>
        <p className="modal-body">
          Are you sure you want to leave the expedition? Your current question progress will be saved.
        </p>
        <div className="modal-actions">
          <button type="button" className="btn btn-outline" onClick={onCancel}>
            Keep Playing
          </button>
          <button type="button" className="btn btn-primary" onClick={onConfirm}>
            Yes, Return Home
          </button>
        </div>
      </div>
    </div>
  );
}

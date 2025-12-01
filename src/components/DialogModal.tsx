/** biome-ignore-all lint/a11y/useKeyWithClickEvents: <explanation> */
/** biome-ignore-all lint/a11y/noStaticElementInteractions: <explanation> */

import { Activity } from 'react';

interface DialogModalProps {
  isOpen: boolean;
  closeDialog: () => void;
  videoUrl?: string;
  title?: string;
}

const DialogModal = ({
  isOpen,
  closeDialog,
  videoUrl,
  title,
}: DialogModalProps) => {
  return (
    <Activity mode={isOpen ? 'visible' : 'hidden'}>
      <div className="dialog-overlay" onClick={() => closeDialog()}>
        <div
          className="dialog-content"
          onClick={(event) => event.stopPropagation()}
        >
          <button
            type="button"
            className="close-icon"
            onClick={() => closeDialog()}
          >
            &times;
          </button>
          <h2>{title}</h2>
          <Activity mode={videoUrl ? 'visible' : 'hidden'}>
            <iframe
              title={title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share; compute-pressure"
              allowFullScreen
              src={videoUrl}
            ></iframe>
          </Activity>
        </div>
      </div>
    </Activity>
  );
};

export default DialogModal;

import React, { useState } from 'react';
import './linkreferral.scss';
import { RxClipboardCopy } from "react-icons/rx";
import { useUserStore } from '../../../store';
import { PiArrowCircleDownRightLight } from "react-icons/pi";

const LinkreferralCode: React.FC = () => {
  const username = useUserStore((state) => state.data.user?.username);
  const [copied, setCopied] = useState(false);

  const referralLink = `${window.location.origin}/auth?ref=${username}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(referralLink);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Error al copiar', err);
    }
  };

  return (
    <div className='card link-referral'>
        <h5><PiArrowCircleDownRightLight/> <span>Tu Enlace de Referido</span></h5>
      {copied && <span className="copy-feedback">¡Copiado!</span>}
      <div className="link-info">
        <code>{referralLink}</code>
        <button onClick={handleCopy} title="Copiar enlace">
          <RxClipboardCopy />
        </button>
      </div>
    </div>
  );
};

export default LinkreferralCode;

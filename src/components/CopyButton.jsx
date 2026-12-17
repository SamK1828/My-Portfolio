import { useEffect, useRef, useState } from 'react';
import { FaCheck, FaCopy } from 'react-icons/fa6';

function CopyButton({
  value,
  label,
  idleText = 'Copy',
  copiedText = 'Copied',
  className = 'copy-btn',
}) {
  const [copied, setCopied] = useState(false);
  const timeoutRef = useRef(null);

  useEffect(() => () => window.clearTimeout(timeoutRef.current), []);

  const handleCopy = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(value);
      } else {
        const helper = document.createElement('textarea');
        helper.value = value;
        helper.setAttribute('readonly', '');
        helper.style.position = 'fixed';
        helper.style.opacity = '0';
        document.body.appendChild(helper);
        helper.select();
        document.execCommand('copy');
        document.body.removeChild(helper);
      }
      setCopied(true);
      window.clearTimeout(timeoutRef.current);
      timeoutRef.current = window.setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      console.error('Unable to copy text to clipboard.', error);
    }
  };

  return (
    <button
      type="button"
      className={`${className}${copied ? ' copied' : ''}`}
      onClick={handleCopy}
      aria-label={copied ? `${label} copied` : `Copy ${label}`}
    >
      {copied ? <FaCheck aria-hidden="true" /> : <FaCopy aria-hidden="true" />}
      <span>{copied ? copiedText : idleText}</span>
    </button>
  );
}

export default CopyButton;

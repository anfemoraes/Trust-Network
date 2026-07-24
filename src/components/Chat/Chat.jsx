import React, { useEffect, useRef } from 'react';
import Bubble from './Bubble';

export default function Chat({ contact, chatHistory, currentMessages }) {
  const scrollRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [chatHistory, currentMessages]);

  return (
    <>
      <div className="phone-head">
        <div className="avatar">{contact.initials}</div>
        <div>
          <div className="contact-name">{contact.name}</div>
          <div className="contact-status">{contact.status}</div>
        </div>
      </div>
      <div className="chat-scroll" ref={scrollRef}>
        {chatHistory.map((msg, i) => (
          <Bubble key={i} who={msg.who} text={msg.text} />
        ))}
        {currentMessages.map((msg, i) => (
          <Bubble key={`curr-${i}`} who={msg.who} text={msg.text} />
        ))}
      </div>
    </>
  );
}

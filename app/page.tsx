'use client';

import { useState } from 'react';

type State = { status: 'idle' | 'loading' | 'success' | 'error'; message: string };

export default function Page() {
  const [phone, setPhone] = useState('');
  const [code, setCode] = useState('');
  const [sent, setSent] = useState(false);
  const [sendState, setSendState] = useState<State>({ status: 'idle', message: '' });
  const [verifyState, setVerifyState] = useState<State>({ status: 'idle', message: '' });

  async function sendCode(e: React.FormEvent) {
    e.preventDefault();
    setSendState({ status: 'loading', message: 'Sending code...' });
    setVerifyState({ status: 'idle', message: '' });
    try {
      const res = await fetch('/api/send-code', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ phone }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Could not send code.');
      setSent(true);
      setSendState({ status: 'success', message: 'Code sent. Check your phone.' });
    } catch (err) {
      setSendState({ status: 'error', message: err instanceof Error ? err.message : 'Something went wrong.' });
    }
  }

  async function verifyCode(e: React.FormEvent) {
    e.preventDefault();
    setVerifyState({ status: 'loading', message: 'Verifying code...' });
    try {
      const res = await fetch('/api/verify-code', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ phone, code }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Could not verify code.');
      if (!data.valid) throw new Error('Invalid code. Please try again.');
      setVerifyState({ status: 'success', message: 'Phone number verified successfully!' });
    } catch (err) {
      setVerifyState({ status: 'error', message: err instanceof Error ? err.message : 'Something went wrong.' });
    }
  }

  return (
    <main>
      <div className="card">
        <h1>Phone verification</h1>
        <p className="muted">Enter your phone number, get a code, then verify it with Twilio Verify.</p>

        <form onSubmit={sendCode}>
          <label htmlFor="phone">Phone number</label>
          <input id="phone" placeholder="+15551234567" value={phone} onChange={(e) => setPhone(e.target.value)} />
          <button disabled={sendState.status === 'loading'} type="submit">Send code</button>
        </form>

        {sendState.status === 'success' && <div className="success">{sendState.message}</div>}
        {sendState.status === 'error' && <div className="error">{sendState.message}</div>}

        <div className={`step ${sent ? '' : ''}`}>
          <h2>Step 2: Verify code</h2>
          <form onSubmit={verifyCode}>
            <label htmlFor="code">Verification code</label>
            <input id="code" placeholder="123456" value={code} onChange={(e) => setCode(e.target.value)} />
            <button disabled={!sent || verifyState.status === 'loading'} type="submit">Verify</button>
          </form>
          <p className="muted">You must send a code before verifying.</p>
          {verifyState.status === 'success' && <div className="success">{verifyState.message}</div>}
          {verifyState.status === 'error' && <div className="error">{verifyState.message}</div>}
        </div>
      </div>
    </main>
  );
}

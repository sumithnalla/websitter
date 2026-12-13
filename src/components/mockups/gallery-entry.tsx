import React from 'react';
import { createRoot } from 'react-dom/client';
import { Mockup, mockupKeys } from './Mockup';
import './mockups.css';

const selected = new URLSearchParams(location.search).get('mockup') as typeof mockupKeys[number] | null;
createRoot(document.getElementById('root')!).render(<main>{selected && mockupKeys.includes(selected) ? <Mockup mockup={selected} /> : mockupKeys.map((key) => <Mockup key={key} mockup={key} />)}</main>);

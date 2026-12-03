import React from 'react';
import { MemoryRouter } from 'react-router';
import '../src/styles.css';
export default { decorators: [Story => <MemoryRouter><Story /></MemoryRouter>] };
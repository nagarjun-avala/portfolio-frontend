import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { beforeEach, expect, it, vi } from 'vitest';
import ContactForm from '@/components/ContactForm';
import { api } from '@/lib/fetchApi';

vi.mock('@/lib/fetchApi', () => ({ api: { post: vi.fn() } }));
beforeEach(() => vi.mocked(api.post).mockReset());

const fill = (label: RegExp, value: string) => fireEvent.change(screen.getByLabelText(label), { target: { value } });

it('asks for the missing fields, and sends nothing', () => {
    render(<ContactForm />);
    fill(/^Name/, 'Asha');
    fireEvent.submit(screen.getByRole('form'));
    expect(screen.getByRole('status')).toHaveTextContent('Please fill in your name, email and message.');
    expect(api.post).not.toHaveBeenCalled();
});

it('sends the subject with the message', async () => {
    vi.mocked(api.post).mockResolvedValue({});
    render(<ContactForm />);
    fill(/^Name/, 'Asha');
    fill(/^Email/, 'asha@example.com');
    fill(/^Subject/, 'A role');
    fill(/^Message/, 'Hello');
    fireEvent.submit(screen.getByRole('form'));
    await waitFor(() => expect(screen.getByRole('status')).toHaveTextContent('Message sent.'));
    expect(api.post).toHaveBeenCalledWith('/contact', expect.objectContaining({ name: 'Asha', subject: 'A role', message: 'Hello' }));
});

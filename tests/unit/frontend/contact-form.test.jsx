import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import ContactPage from '../../../frontend/src/pages/ContactPage';
import { api } from '../../../frontend/src/services/api';

function renderContact() {
  return render(
    <MemoryRouter initialEntries={['/contact-us']}>
      <ContactPage />
    </MemoryRouter>,
  );
}

describe('ContactPage and EnquiryForm', () => {
  test('renders Google Maps iframe, removes Get Directions & Chat on WhatsApp, shows Follow Us icons including unlinked YouTube', () => {
    renderContact();
    const mapFrame = screen.getByTitle(/grexotix edutech llp location/i);
    expect(mapFrame).toHaveAttribute('src', expect.stringContaining('maps.google.com'));
    expect(screen.getByRole('link', { name: /open in google maps/i })).toHaveAttribute(
      'href',
      expect.stringContaining('google.com/maps/search'),
    );
    expect(screen.queryByRole('link', { name: /get directions/i })).not.toBeInTheDocument();
    expect(screen.queryByRole('link', { name: /chat on whatsapp/i })).not.toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Facebook' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'LinkedIn' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Instagram' })).toBeInTheDocument();
    expect(screen.getByRole('img', { name: /youtube/i })).toBeInTheDocument();
    expect(screen.queryByRole('link', { name: /youtube/i })).not.toBeInTheDocument();
    expect(screen.getByRole('link', { name: /info@grexotix\.com/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /\+91-9345 389 135/i })).toBeInTheDocument();
  });

  test('shows client validation messages on invalid submission', async () => {
    const user = userEvent.setup();
    renderContact();
    await user.click(screen.getByRole('button', { name: /submit enquiry/i }));
    expect(await screen.findByText(/please enter your full name/i)).toBeInTheDocument();
    expect(screen.getByText(/please enter a valid email address/i)).toBeInTheDocument();
    expect(screen.getByText(/please enter a valid phone number/i)).toBeInTheDocument();
    expect(screen.getByText(/please enter at least 10 characters/i)).toBeInTheDocument();
  });

  test('submits valid enquiry and renders server reference code', async () => {
    const user = userEvent.setup();
    const spy = vi.spyOn(api, 'submitContact').mockResolvedValueOnce({
      data: { referenceCode: 'CNT-261215-ABC123' },
      message: 'Thank you for contacting Grexotix. Your reference number is CNT-261215-ABC123.',
    });

    renderContact();
    await user.type(screen.getByLabelText(/full name/i), 'Priya Sharma');
    await user.type(screen.getByLabelText(/organisation/i), 'Ooty Design Studio');
    await user.type(screen.getByLabelText(/email address/i), 'priya@example.com');
    await user.type(screen.getByLabelText(/phone number/i), '+91 98765 43210');
    await user.selectOptions(screen.getByLabelText(/interested service/i), 'Web Development');
    await user.type(screen.getByLabelText(/message/i), 'We want to build a new corporate website.');
    await user.click(screen.getByRole('button', { name: /submit enquiry/i }));

    expect(await screen.findByText(/enquiry submitted successfully/i)).toBeInTheDocument();
    expect(screen.getByText(/Ref:\s*CNT-261215-ABC123/)).toBeInTheDocument();
    expect(spy).toHaveBeenCalledTimes(1);
  });

  test('displays honest error message when backend submission fails', async () => {
    const user = userEvent.setup();
    vi.spyOn(api, 'submitContact').mockRejectedValueOnce(
      new Error('Database service is temporarily unavailable.'),
    );

    renderContact();
    await user.type(screen.getByLabelText(/full name/i), 'Rahul Nair');
    await user.type(screen.getByLabelText(/email address/i), 'rahul@example.com');
    await user.type(screen.getByLabelText(/phone number/i), '9876543210');
    await user.type(screen.getByLabelText(/message/i), 'Testing backend outage handling message.');
    await user.click(screen.getByRole('button', { name: /submit enquiry/i }));

    expect(await screen.findByRole('alert')).toHaveTextContent(/database service is temporarily unavailable/i);
    expect(screen.queryByText(/enquiry submitted successfully/i)).not.toBeInTheDocument();
  });
});

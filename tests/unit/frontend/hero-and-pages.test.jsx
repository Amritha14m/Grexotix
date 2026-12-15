import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import DigitalStudioHero from '../../../frontend/src/components/studio/DigitalStudioHero';
import OurProductsPage from '../../../frontend/src/pages/OurProductsPage';
import CampusToCorporatePage from '../../../frontend/src/pages/CampusToCorporatePage';
import PageHero from '../../../frontend/src/components/ui/PageHero';
import { C2C_PROGRAMS } from '../../../frontend/src/data/campusToCorporate';

function renderWithRouter(ui, initialEntry = '/') {
  return render(<MemoryRouter initialEntries={[initialEntry]}>{ui}</MemoryRouter>);
}

describe('DigitalStudioHero', () => {
  test('renders headline, CTAs, scene tabs without 01/07 counter or play/pause buttons', () => {
    renderWithRouter(<DigitalStudioHero />);
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/building digital experiences/i);
    expect(screen.getByRole('link', { name: /explore our services/i })).toHaveAttribute('href', '/services');
    expect(screen.getByRole('link', { name: /contact grexotix/i })).toHaveAttribute('href', '/contact-us');

    // No slide counters or play/pause buttons
    expect(screen.queryByText(/01\s*\/\s*07/)).not.toBeInTheDocument();
    expect(screen.queryByText(/04\s*\/\s*07/)).not.toBeInTheDocument();
    expect(screen.queryByRole('button', { name: /pause/i })).not.toBeInTheDocument();
    expect(screen.queryByRole('button', { name: /play|resume/i })).not.toBeInTheDocument();
  });

  test('switches scenes via tab buttons and next/prev arrows', async () => {
    const user = userEvent.setup();
    renderWithRouter(<DigitalStudioHero />);
    await user.click(screen.getByRole('tab', { name: 'SEO' }));
    expect(screen.getByText(/seo & search visibility/i)).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: /next studio scene/i }));
    expect(screen.getByText(/ai agents & automation/i)).toBeInTheDocument();
    await user.click(screen.getByRole('tab', { name: 'Grexotix' }));
    expect(screen.getByText(/complete digital production studio/i)).toBeInTheDocument();
  });
});

describe('OurProductsPage', () => {
  test('displays Coming Soon content with navigation CTAs and no fake products', () => {
    renderWithRouter(<OurProductsPage />, '/our-products');
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/our products/i);
    expect(screen.getByText(/innovative digital products & solutions by grexotix/i)).toBeInTheDocument();
    expect(screen.getByText('Coming Soon')).toBeInTheDocument();
    expect(screen.getByText(/exciting solutions are coming soon/i)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /back to home/i })).toHaveAttribute('href', '/');
    expect(screen.getByRole('link', { name: /enquire \/ contact us/i })).toHaveAttribute(
      'href',
      '/contact-us?type=General+Enquiry',
    );
  });
});

describe('PageHero breadcrumbs', () => {
  test('renders accessible readable breadcrumbs with links and current page', () => {
    renderWithRouter(
      <PageHero
        title="Campus to Corporate"
        breadcrumbs={[
          { label: 'Education & Training', to: '/education' },
          { label: 'Campus to Corporate' },
        ]}
      />,
    );
    const nav = screen.getByRole('navigation', { name: /breadcrumb/i });
    expect(nav.className).toMatch(/text-\[13\.5px\]/);
    expect(nav.className).toMatch(/sm:text-\[15px\]/);
    expect(within(nav).getByRole('link', { name: 'Home' })).toHaveAttribute('href', '/');
    expect(within(nav).getByRole('link', { name: 'Education & Training' })).toHaveAttribute('href', '/education');
    expect(within(nav).getByText('Campus to Corporate')).toHaveAttribute('aria-current', 'page');
  });
});

describe('CampusToCorporatePage', () => {
  test('renders all 15 training programs and supports inline accordion expansion and modal', async () => {
    const user = userEvent.setup();
    renderWithRouter(<CampusToCorporatePage />, '/campus-to-corporate');
    const programsSection = document.getElementById('programs');
    for (const prog of C2C_PROGRAMS) {
      expect(within(programsSection).getByText(prog.name)).toBeInTheDocument();
    }

    // Expand first program accordion inline
    const toggle = screen.getByRole('button', { name: /employability skills development program/i });
    await user.click(toggle);
    expect(toggle).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByText(/expected outcome/i)).toBeInTheDocument();

    // Open Quick View modal
    const quickBtns = screen.getAllByRole('button', { name: /quick view/i });
    await user.click(quickBtns[0]);
    const dialog = screen.getByRole('dialog');
    expect(within(dialog).getByText(/key modules/i)).toBeInTheDocument();
    await user.keyboard('{Escape}');
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });
});

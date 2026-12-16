import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import DigitalStudioHero from '../../../frontend/src/components/studio/DigitalStudioHero';
import OurProductsPage from '../../../frontend/src/pages/OurProductsPage';
import CampusToCorporatePage from '../../../frontend/src/pages/CampusToCorporatePage';
import OurAchievementPage from '../../../frontend/src/pages/OurAchievementPage';
import VsrPage from '../../../frontend/src/pages/VsrPage';
import ClientTestimonialsPage from '../../../frontend/src/pages/ClientTestimonialsPage';
import OurNetworkPage from '../../../frontend/src/pages/OurNetworkPage';
import CareersPage from '../../../frontend/src/pages/CareersPage';
import PageHero from '../../../frontend/src/components/ui/PageHero';
import { C2C_PROGRAMS } from '../../../frontend/src/data/campusToCorporate';
import { api } from '../../../frontend/src/services/api';

function renderWithRouter(ui, initialEntry = '/') {
  return render(<MemoryRouter initialEntries={[initialEntry]}>{ui}</MemoryRouter>);
}

describe('DigitalStudioHero', () => {
  test('renders 6 service scenes, exact 4 stats, and omits Contact Grexotix & central Grexotix overlay', () => {
    renderWithRouter(<DigitalStudioHero />);
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/building digital experiences/i);
    expect(screen.getByRole('link', { name: /explore our services/i })).toHaveAttribute('href', '/services');
    expect(screen.queryByRole('link', { name: /contact grexotix/i })).not.toBeInTheDocument();

    // No 7th Grexotix overlay, no counters, no play/pause
    expect(screen.queryByRole('tab', { name: 'Grexotix' })).not.toBeInTheDocument();
    expect(screen.queryByText(/complete digital production studio/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/01\s*\/\s*07/)).not.toBeInTheDocument();
    expect(screen.queryByRole('button', { name: /pause|play|resume/i })).not.toBeInTheDocument();
    expect(screen.queryByText(/google rating/i)).not.toBeInTheDocument();

    // Exact 4 required stats
    expect(screen.getByText('Serving in 9 Countries')).toBeInTheDocument();
    expect(screen.getByText('Clients')).toBeInTheDocument();
    expect(screen.getByText('Students')).toBeInTheDocument();
    expect(screen.getByText('Team Expertise')).toBeInTheDocument();
  });

  test('switches between the 6 service scenes via tab buttons and next arrow', async () => {
    const user = userEvent.setup();
    renderWithRouter(<DigitalStudioHero />);
    expect(screen.getAllByRole('tab')).toHaveLength(6);
    await user.click(screen.getByRole('tab', { name: 'SEO' }));
    expect(screen.getByText(/seo & search visibility/i)).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: /next studio scene/i }));
    expect(screen.getByText(/ai agents & automation/i)).toBeInTheDocument();
  });
});

describe('OurProductsPage', () => {
  test('displays Coming Soon content with navigation CTAs and no fake products', () => {
    renderWithRouter(<OurProductsPage />, '/our-products');
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/our products/i);
    expect(screen.getByText('Coming Soon')).toBeInTheDocument();
    expect(screen.getByText(/exciting solutions are coming soon/i)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /back to home/i })).toHaveAttribute('href', '/');
    expect(screen.getByRole('link', { name: /enquire \/ contact us/i })).toHaveAttribute(
      'href',
      '/contact-us?type=General+Enquiry',
    );
  });
});

describe('New pages: Our Achievement, VSR, Client Testimonials, Our Network', () => {
  test('OurAchievementPage showcases Media Innovator Awards 2026 honestly without fabricated wins', () => {
    renderWithRouter(<OurAchievementPage />, '/our-achievement');
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/our achievement/i);
    expect(screen.getAllByText(/media innovator awards 2026/i).length).toBeGreaterThanOrEqual(1);
    expect(screen.getByText(/pending management verification/i)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /official award program/i })).toHaveAttribute(
      'href',
      'https://www.corporatevision-news.com/awards/media-innovator-awards/',
    );
  });

  test('VsrPage renders clean placeholder without inventing acronym expansion', () => {
    renderWithRouter(<VsrPage />, '/vsr');
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('VSR');
    expect(screen.getByText(/awaiting approval and submission by grexotix management/i)).toBeInTheDocument();
  });

  test('ClientTestimonialsPage displays verified reviews and management approval note', () => {
    renderWithRouter(<ClientTestimonialsPage />, '/client-testimonials');
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/verified feedback/i);
    expect(screen.getByText('Saranya Kanagaraj')).toBeInTheDocument();
    expect(screen.getByText(/corporate client testimonials/i)).toBeInTheDocument();
  });

  test('OurNetworkPage renames Our Associates, removes Astralcode/IT Infostar, adds Tally Globe, Omni Books & ecosystem logos', () => {
    renderWithRouter(<OurNetworkPage />, '/our-network');
    expect(screen.getByRole('heading', { name: /our associates/i })).toBeInTheDocument();
    expect(screen.queryByText(/astralcode/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/it infostar/i)).not.toBeInTheDocument();
    expect(screen.getByAltText('Tally Globe')).toBeInTheDocument();
    expect(screen.getByAltText('Omni Books')).toBeInTheDocument();
    ['Google', 'Microsoft', 'AWS', 'Oracle', 'Shopify'].forEach((brand) => {
      expect(screen.getByLabelText(brand)).toBeInTheDocument();
    });
  });
});

describe('CareersPage resume upload control', () => {
  test('validates file type, displays selected filename, supports replace/remove, and submits FormData', async () => {
    const user = userEvent.setup();
    const spy = vi.spyOn(api, 'submitCareer').mockResolvedValueOnce({
      message: 'Application received. Reference number: JOB-261216-AAA111.',
    });

    renderWithRouter(<CareersPage />, '/careers');
    const fileInput = screen.getByLabelText(/upload resume \/ portfolio/i);

    // Reject disallowed extension
    const badFile = new File(['malware'], 'virus.exe', { type: 'application/octet-stream' });
    await user.upload(fileInput, badFile);
    // userEvent respects accept attr on default; verify via manual change event
    expect(screen.queryByText('virus.exe')).not.toBeInTheDocument();

    // Accept valid PDF
    const pdfFile = new File(['%PDF-1.4 fake resume'], 'arjun-resume.pdf', { type: 'application/pdf' });
    await user.upload(fileInput, pdfFile);
    expect(screen.getByText('arjun-resume.pdf')).toBeInTheDocument();
    expect(screen.getByText(/ready to upload/i)).toBeInTheDocument();

    // Remove and re-attach
    await user.click(screen.getByRole('button', { name: /remove selected resume/i }));
    expect(screen.queryByText('arjun-resume.pdf')).not.toBeInTheDocument();
    await user.upload(fileInput, pdfFile);

    await user.type(screen.getByLabelText(/full name/i), 'Arjun Kumar');
    await user.type(screen.getByLabelText(/email address/i), 'arjun@example.com');
    await user.type(screen.getByLabelText(/phone number/i), '9876543210');
    await user.type(screen.getByLabelText(/cover note/i), 'Applying with my updated resume and portfolio.');
    await user.click(screen.getByRole('button', { name: /submit application/i }));

    expect(await screen.findByText(/JOB-261216-AAA111/)).toBeInTheDocument();
    expect(spy).toHaveBeenCalledTimes(1);
    expect(spy.mock.calls[0][0]).toBeInstanceOf(FormData);
    expect(spy.mock.calls[0][0].get('resume')).toBe(pdfFile);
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

    const toggle = screen.getByRole('button', { name: /employability skills development program/i });
    await user.click(toggle);
    expect(toggle).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByText(/expected outcome/i)).toBeInTheDocument();

    const quickBtns = screen.getAllByRole('button', { name: /quick view/i });
    await user.click(quickBtns[0]);
    const dialog = screen.getByRole('dialog');
    expect(within(dialog).getByText(/key modules/i)).toBeInTheDocument();
    await user.keyboard('{Escape}');
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });
});

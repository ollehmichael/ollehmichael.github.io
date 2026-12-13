import type { TimelineRole } from '@/lib/career';
import { fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import RoleDialog from './role-dialog';

const role: TimelineRole = {
  company: 'Acme Limited',
  short: 'Acme',
  position: 'Engineer',
  dates: 'Aug 2016 – Jun 2018',
  start: 'Aug 2016',
  end: 'Jun 2018',
  link: 'https://acme.example/',
  now: false,
  description: 'Built things that mattered.',
  logo: null,
  icon: 'rocket',
  projects: [
    { id: 'first', title: 'First project' },
    { id: 'second', title: 'Second project' },
  ],
};

const proto = HTMLDialogElement.prototype as unknown as {
  showModal?: () => void;
  close?: () => void;
};
const saved = { showModal: proto.showModal, close: proto.close };
afterEach(() => {
  proto.showModal = saved.showModal;
  proto.close = saved.close;
});

/** Gives the dialog the browser's own open and close, as jsdom lacks them. */
function nativeDialog() {
  proto.showModal = vi.fn(function (this: HTMLDialogElement) {
    this.setAttribute('open', '');
  });
  proto.close = vi.fn(function (this: HTMLDialogElement) {
    this.removeAttribute('open');
    this.dispatchEvent(new Event('close'));
  });
}

describe('RoleDialog', () => {
  it('stays closed with no role', () => {
    const { container } = render(<RoleDialog role={null} onClose={vi.fn()} />);
    expect(container.querySelector('dialog')).not.toHaveAttribute('open');
    expect(container.querySelector('dialog')).toBeEmptyDOMElement();
  });

  it('opens as a modal with who and when, the story, the site and the projects', () => {
    nativeDialog();
    render(<RoleDialog role={role} onClose={vi.fn()} />);

    expect(proto.showModal).toHaveBeenCalledOnce();
    const dialog = screen.getByRole('dialog', { name: 'Acme Limited' });
    expect(dialog).toHaveAttribute('open');
    expect(screen.getByText('Engineer')).toBeInTheDocument();
    expect(screen.getByText(/Aug 2016 – Jun 2018/)).toHaveTextContent(
      '(1y 11m)'
    );
    expect(screen.getByText('Built things that mattered.')).toBeInTheDocument();
    const site = screen.getByRole('link', { name: 'Visit the website ↗' });
    expect(site).toHaveAttribute('href', 'https://acme.example/');
    expect(site).toHaveAttribute('target', '_blank');
    expect(screen.getByRole('link', { name: 'First project' })).toHaveAttribute(
      'href',
      '/projects/first'
    );
  });

  it('closes on the close button and on a click outside it, keeping the role while it fades', () => {
    nativeDialog();
    const onClose = vi.fn();
    const { container, rerender } = render(
      <RoleDialog role={role} onClose={onClose} />
    );
    const dialog = container.querySelector('dialog')!;

    fireEvent.click(screen.getByRole('button', { name: 'Close' }));
    expect(dialog).not.toHaveAttribute('open');
    expect(onClose).toHaveBeenCalledOnce();
    rerender(<RoleDialog role={null} onClose={onClose} />);
    expect(screen.getByText('Built things that mattered.')).toBeInTheDocument();

    rerender(<RoleDialog role={{ ...role }} onClose={onClose} />);
    fireEvent.click(screen.getByText('Built things that mattered.'));
    expect(dialog).toHaveAttribute('open');
    fireEvent.click(dialog);
    expect(dialog).not.toHaveAttribute('open');
    expect(onClose).toHaveBeenCalledTimes(2);
  });

  it('opens and closes by its attribute where the browser has no modal dialog', () => {
    proto.showModal = undefined;
    proto.close = undefined;
    const onClose = vi.fn();
    const { container } = render(
      <RoleDialog
        role={{ ...role, link: null, projects: [] }}
        onClose={onClose}
      />
    );
    const dialog = container.querySelector('dialog')!;
    expect(dialog).toHaveAttribute('open');
    expect(screen.queryByRole('link')).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Close' }));
    expect(dialog).not.toHaveAttribute('open');
    expect(onClose).toHaveBeenCalledOnce();
  });
});

type Guestplan = { openBookingWidget?: () => void; openWidget?: () => void };

/** Opens the Guestplan reservation popup loaded in the root layout. Returns false while it is not ready. */
export function openBooking(): boolean {
  const guestplan = (window as Window & { _gstpln?: Guestplan })._gstpln;
  const open = guestplan?.openBookingWidget ?? guestplan?.openWidget;
  if (!open) return false;
  open.call(guestplan);
  return true;
}

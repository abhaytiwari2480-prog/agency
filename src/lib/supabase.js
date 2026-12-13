const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;
const googleSheetWebhookUrl = import.meta.env.VITE_GOOGLE_SHEET_WEBHOOK_URL;

export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey);
export const isGoogleSheetConfigured = Boolean(googleSheetWebhookUrl);

let supabaseClientPromise = null;
async function getSupabaseClient() {
  if (!isSupabaseConfigured) return null;
  if (!supabaseClientPromise) {
    supabaseClientPromise = import('@supabase/supabase-js').then(({ createClient }) =>
      createClient(supabaseUrl, supabaseAnonKey)
    );
  }
  return supabaseClientPromise;
}

function getIstTimestampMeta() {
  const now = new Date();
  const tz = 'Asia/Kolkata';
  const day = new Intl.DateTimeFormat('en-IN', { weekday: 'long', timeZone: tz }).format(now);
  const dayShort = new Intl.DateTimeFormat('en-IN', { weekday: 'short', timeZone: tz }).format(now);
  const date = new Intl.DateTimeFormat('en-IN', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    timeZone: tz
  }).format(now);
  const time = new Intl.DateTimeFormat('en-IN', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
    timeZone: tz
  }).format(now);
  const isoDate = new Intl.DateTimeFormat('en-CA', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    timeZone: tz
  }).format(now);

  return { day, day_short: dayShort, date, time, iso_date: isoDate };
}

async function syncLeadToGoogleSheet(sheetPayload) {
  if (!googleSheetWebhookUrl) return;
  try {
    const timeMeta = getIstTimestampMeta();
    await fetch(googleSheetWebhookUrl, {
      method: 'POST',
      mode: 'no-cors',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({ ...timeMeta, ...sheetPayload })
    });
  } catch (err) {
    console.warn('[GoogleSheet] Live sync error:', err?.message || err);
  }
}

async function insertRecord(table, payload, sheetPayload) {
  const tasks = [];

  if (isSupabaseConfigured) {
    tasks.push(
      getSupabaseClient()
        .then((client) => (client ? client.from(table).insert([payload]) : { error: null }))
        .then(({ error }) => {
          if (error) {
            console.warn(`[Supabase] Insert into "${table}" failed:`, error.message);
            return { ok: false, error: error.message };
          }
          return { ok: true, error: null };
        })
        .catch((err) => {
          console.warn(`[Supabase] Unexpected error on "${table}":`, err);
          return { ok: false, error: err?.message || 'Network error' };
        })
    );
  }

  if (sheetPayload) {
    tasks.push(syncLeadToGoogleSheet(sheetPayload));
  }

  if (tasks.length === 0) {
    return { ok: false, error: 'Backend is not configured.' };
  }

  const results = await Promise.all(tasks);
  return results[0] || { ok: true, error: null };
}

export function saveVisitorEnquiry({ name, destination, peopleCount, phone }) {
  return insertRecord(
    'visitor_enquiries',
    {
      name,
      destination,
      people_count: Number(peopleCount) || 1,
      phone
    },
    {
      lead_type: '15s Visitor Popup',
      name,
      phone,
      email: '',
      destination,
      people_group: `${Number(peopleCount) || 1} Person(s)`,
      details: 'Quick visitor enquiry popup'
    }
  );
}

export function saveCustomTripRequest({ mode, tripScope, destination, dates, groupSize, name, contact }) {
  return insertRecord(
    'custom_trip_requests',
    {
      mode: mode || 'package',
      trip_scope: tripScope || 'national',
      destination,
      dates: dates || null,
      group_size: groupSize || null,
      name,
      contact
    },
    {
      lead_type: mode === 'trek' ? 'Customize Trek' : `Customize Package (${tripScope || 'national'})`,
      name,
      phone: contact,
      email: '',
      destination,
      people_group: groupSize || '',
      details: dates ? `Dates: ${dates}` : 'Custom itinerary request'
    }
  );
}

export function savePackageBooking({
  packageId,
  packageName,
  destination,
  departureCity,
  sharingTier,
  guests,
  pickupPoint,
  dropPoint,
  estimatedTotalInr,
  bookingName,
  bookingPhone,
  bookingEmail
}) {
  return insertRecord(
    'package_bookings',
    {
      package_id: packageId || null,
      package_name: packageName,
      destination: destination || null,
      departure_city: departureCity || null,
      sharing_tier: sharingTier || null,
      guests: Number(guests) || 1,
      pickup_point: pickupPoint || null,
      drop_point: dropPoint || null,
      estimated_total_inr: Number(estimatedTotalInr) || 0,
      lead_name: bookingName,
      phone: bookingPhone,
      email: bookingEmail || null
    },
    {
      lead_type: 'Package Booking',
      name: bookingName,
      phone: bookingPhone,
      email: bookingEmail || '',
      destination: `${destination || ''} — ${packageName}`.trim(),
      people_group: `${Number(guests) || 1} Guests (${sharingTier || 'Standard'})`,
      details: `City: ${departureCity || '-'} | Total: ₹${Number(estimatedTotalInr || 0).toLocaleString('en-IN')}`
    }
  );
}

export function saveBrochureLead({ packageId, packageName, destination, guestName, phone, peopleCount, age }) {
  const count = peopleCount || age;
  return insertRecord(
    'brochure_leads',
    {
      package_id: packageId || null,
      package_name: packageName,
      destination: destination || null,
      guest_name: guestName,
      phone,
      age: count ? Number(count) : null
    },
    {
      lead_type: 'PDF Itinerary Request',
      name: guestName,
      phone,
      email: '',
      destination: `${destination || ''} — ${packageName}`.trim(),
      people_group: count ? `${count} Person(s)` : '',
      details: `Requested PDF itinerary on WhatsApp: ${phone}`
    }
  );
}

export function saveGuestReview({ name, email, rating, destination, comment }) {
  return insertRecord(
    'guest_reviews',
    {
      name,
      email: email || null,
      rating: Number(rating) || 5,
      destination: destination || null,
      comment
    },
    {
      lead_type: 'Guest Review (Pending Approval)',
      name,
      phone: '',
      email: email || '',
      destination: destination || '',
      people_group: `${Number(rating) || 5}/5 Stars`,
      details: `[PENDING APPROVAL] ${comment}`
    }
  );
}

export async function fetchApprovedReviews() {
  if (!isSupabaseConfigured) return [];
  try {
    const client = await getSupabaseClient();
    if (!client) return [];
    const { data, error } = await client
      .from('guest_reviews')
      .select('id, created_at, name, rating, destination, comment')
      .eq('status', 'approved')
      .order('created_at', { ascending: false });

    if (error || !Array.isArray(data)) return [];
    return data;
  } catch {
    return [];
  }
}

export function saveNewsletterSubscriber({ email }) {
  return insertRecord(
    'newsletter_subscribers',
    { email },
    {
      lead_type: 'Trip Updates & Offers',
      name: '',
      phone: '',
      email,
      destination: '',
      people_group: '',
      details: 'Subscribed to Trip Updates & Offers'
    }
  );
}

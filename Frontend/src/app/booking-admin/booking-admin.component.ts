import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { Router, ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

type DeliveryType = 'standard' | 'express' | 'sameday';
type PackingPreference = 'basic' | 'premium';

@Component({
  selector: 'app-bookings-admin',
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule, RouterModule],
  templateUrl: './booking-admin.component.html',
  styleUrls: ['./booking-admin.component.css']
})
export class BookingAdminComponent implements OnInit {
  selectedUser = { name: '', address: '', contact: '' };

  // Cascading country/state/city/pincode data (trimmed subset)
  countries = [
    {
      name: 'India',
      dialCode: '+91',
      flag: '🇮🇳',
      phoneLengths: [10],
      states: [
        {
          name: 'Maharashtra',
          cities: [
            { name: 'Mumbai', pincodes: ['400001', '400002', '400003'] },
            { name: 'Pune', pincodes: ['411001', '411002', '411003'] }
          ]
        },
        {
          name: 'Karnataka',
          cities: [
            { name: 'Bengaluru', pincodes: ['560001', '560002'] },
            { name: 'Mysuru', pincodes: ['570001', '570002'] }
          ]
        }
      ]
    },
    {
      name: 'USA',
      dialCode: '+1',
      flag: '🇺🇸',
      phoneLengths: [10],
      states: [
        {
          name: 'California',
          cities: [
            { name: 'Los Angeles', pincodes: ['90001', '90002'] },
            { name: 'San Francisco', pincodes: ['94101', '94102'] }
          ]
        }
      ]
    }
  ];

  states: any[] = [];
  cities: any[] = [];
  pincodes: any[] = [];

  // Combined user address fields for receiver (used to build receiverAddress)
  user = {
    country: '',
    state: '',
    city: '',
    pincode: '',
    houseNumber: '',
    street: '',
    landmark: '',
    countryCode: '+91'
  };

  booking = {
    receiverName: '',
    receiverAddress: '',
    receiverPin: '',
    customerId: '',
    receiverMobile: '',
    parcelWeightInGram: 0,
    parcelWeight: 0,
    distanceKm: 0,
    parcelContentsDescription: '',
    parcelDeliveryType: '' as DeliveryType | '',
    parcelPackingPreference: '' as PackingPreference | '',
    parcelPickupTime: '',
    parcelDropoffTime: ''
  };

  parcelServiceCost = 0;
  bookingId = '';
  error = '';
  success = '';
  showPaymentPopup = false;
  pendingPaymentAmount: number | null = null;
  pendingBookingId: string | null = null;
  // Minimum dropoff/pickup constraints and notices
  minPickupDateTime: string = '';
  minDropoffDateTime: string = '';
  sameDayNotice: string = '';
  // Maximum allowed parcel weight in grams
  readonly MAX_PARCEL_WEIGHT = 19999000;

  readonly baseRate = 50;
  readonly weightChargePerGram = 0.02;
  readonly deliveryCharges: Record<DeliveryType, number> = {
    standard: 30,
    express: 80,
    sameday: 150
  };
  readonly packingCharges: Record<PackingPreference, number> = {
    basic: 10,
    premium: 30
  };
  //readonly adminFee = 50;
  readonly taxRate = 0.05;

  constructor(private http: HttpClient, private router: Router, private route: ActivatedRoute) {}
  navigateTo(path: string) {
      if (path === 'home') {
        const isAdmin = (typeof window !== 'undefined') ? localStorage.getItem('isadmin') : null;
        if (isAdmin === 'true') this.router.navigate(['/home-admin']);
        else this.router.navigate(['/home']);
        return;
      }
      if (path === 'logout') {
        // clear session on logout
        if (typeof window !== 'undefined' && typeof window.localStorage !== 'undefined') localStorage.clear();
        this.router.navigate(['/']);
      } else if (path === 'booking-service-admin') {
        this.router.navigate(['/booking-admin']);
      } else if (path === 'all-bookings') {
        this.router.navigate(['/all-bookings-admin']);
      } else if (path === 'view-all-feedback') {
        this.router.navigate(['/view-all-feedback']);
      } else {
        this.router.navigate([path]);
      }
    }
  ngOnInit() {
    // Demo: populate user from route or hardcoded for now
    this.selectedUser = {
      name: this.route.snapshot.queryParamMap.get('name') || 'Default Customer',
      address: this.route.snapshot.queryParamMap.get('address') || 'Unknown Address',
      contact: this.route.snapshot.queryParamMap.get('contact') || 'Unknown Contact'
    };
    const now = new Date();
    const tomorrow = new Date(
      now.getFullYear(),
      now.getMonth(),
      now.getDate() + 1,
      0, 0, 0
    );

    const yyyy = tomorrow.getFullYear();
    const mm = String(tomorrow.getMonth() + 1).padStart(2, '0');
    const dd = String(tomorrow.getDate()).padStart(2, '0');
    const hh = '00';
    const min = '00';
    this.minPickupDateTime = `${yyyy}-${mm}-${dd}T${hh}:${min}`;
  }

  cancelPayment() {
    this.showPaymentPopup = false;
    // keep bookingId visible on the page but clear pending values
    this.pendingBookingId = null;
    this.pendingPaymentAmount = null;
  }

  proceedToPayment() {
    // navigate to payment route with the stored booking/amount
    const bid = this.pendingBookingId || this.bookingId;
    const amount = this.pendingPaymentAmount || this.parcelServiceCost;
    this.showPaymentPopup = false;
    this.pendingBookingId = null;
    this.pendingPaymentAmount = null;
    if (bid) {
      this.router.navigate(['/payment'], { state: { bookingId: bid, amount } });
    }
  }

  private formatDateTime(date: Date): string {
    const yyyy = date.getFullYear();
    const mm = String(date.getMonth() + 1).padStart(2, '0');
    const dd = String(date.getDate()).padStart(2, '0');
    const hh = String(date.getHours()).padStart(2, '0');
    const min = String(date.getMinutes()).padStart(2, '0');
    return `${yyyy}-${mm}-${dd}T${hh}:${min}`;
  }

  onPickupOrDeliveryTypeChange() {
    // If missing pickup or delivery type we cannot compute dropoff constraints
    if (!this.booking.parcelPickupTime || !this.booking.parcelDeliveryType) {
      this.minDropoffDateTime = '';
      this.sameDayNotice = '';
      return;
    }

    // If same-day chosen but distance disallows it, clear selection and show notice
    if (this.booking.parcelDeliveryType === 'sameday' && !this.canUseWithin24Hours()) {
      this.booking.parcelDeliveryType = '';
      this.sameDayNotice = 'Same-day delivery will be unavailable for distances greater than 100 km.';
      this.minDropoffDateTime = '';
      return;
    } else {
      this.sameDayNotice = '';
    }

    const pickupTime = new Date(this.booking.parcelPickupTime);
    let dropoffTime: Date;

    switch (this.booking.parcelDeliveryType) {
      case 'standard':
        dropoffTime = new Date(pickupTime);
        dropoffTime.setDate(pickupTime.getDate() + 7);
        this.minDropoffDateTime = this.formatDateTime(dropoffTime);
        break;
      case 'express':
        dropoffTime = new Date(pickupTime);
        dropoffTime.setDate(pickupTime.getDate() + 3);
        this.minDropoffDateTime = this.formatDateTime(dropoffTime);
        break;
      case 'sameday':
        dropoffTime = new Date(pickupTime.getTime() + 24 * 60 * 60 * 1000);
        this.minDropoffDateTime = this.formatDateTime(dropoffTime);
        // auto-fill dropoff to minimum for same-day selection
        this.booking.parcelDropoffTime = this.minDropoffDateTime;
        break;
      default:
        this.minDropoffDateTime = '';
        break;
    }

    if (this.minDropoffDateTime) {
      try {
        const currentDrop = this.booking.parcelDropoffTime ? new Date(this.booking.parcelDropoffTime) : null;
        const minDrop = new Date(this.minDropoffDateTime);
        if (!currentDrop || currentDrop < minDrop) {
          this.booking.parcelDropoffTime = this.minDropoffDateTime;
        }
      } catch (e) {
        // ignore parse errors
      }
    }
  }

  /**
   * Validate pickup and dropoff times. Returns null when valid, otherwise an error string.
   */
  public validateTimes(): string | null {
    if (!this.booking.parcelPickupTime || !this.booking.parcelDropoffTime) {
      return 'Pickup and dropoff times are required.';
    }

    const pickup = new Date(this.booking.parcelPickupTime);
    const dropoff = new Date(this.booking.parcelDropoffTime);

    if (isNaN(pickup.getTime()) || isNaN(dropoff.getTime())) {
      return 'Invalid pickup or dropoff date/time.';
    }

    if (dropoff <= pickup) {
      return 'Dropoff time must be after pickup time.';
    }

    if (this.minDropoffDateTime) {
      const minDrop = new Date(this.minDropoffDateTime);
      if (dropoff < minDrop) {
        return `Dropoff must be on or after ${this.minDropoffDateTime} (required for selected delivery type).`;
      }
    }

    return null;
  }

  /**
   * True when same-day delivery is allowed (distance <= 100 km)
   */
  canUseWithin24Hours(): boolean {
    const d = Number(this.booking.distanceKm || 0);
    if (isNaN(d)) return true;
    return d <= 100;
  }

  onDistanceChange() {
    // If user increases distance beyond same-day capability and sameday was selected, clear it
    if (!this.canUseWithin24Hours() && this.booking.parcelDeliveryType === 'sameday') {
      this.booking.parcelDeliveryType = '';
      this.sameDayNotice = 'Same-day delivery unavailable for distances greater than 100 km.';
    } else {
      this.sameDayNotice = '';
    }
  }

  // Ensure distance stays within allowed bounds (1..20000)
  onDistanceInput() {
    if (this.booking && this.booking.distanceKm !== undefined && this.booking.distanceKm !== null) {
      let val = Number(this.booking.distanceKm) || 0;
      if (isNaN(val) || val < 0) val = 0;
      if (val > 20000) val = 20000;
      // ensure integer
      val = Math.floor(val);
      this.booking.distanceKm = val;
      // run existing change handler to update any dependent state
      this.onDistanceChange();
    }
  }

  calculateAdminServiceCost() {
    if (!this.booking.parcelDeliveryType || !this.booking.parcelPackingPreference) {
      return 0;
    }
    // Use whichever weight field is provided (parcelWeightInGram preferred, fallback to parcelWeight)
    const weightInGram = Number(this.booking.parcelWeightInGram) || Number(this.booking.parcelWeight) || 0;
    const weightCharge = weightInGram * this.weightChargePerGram;
    const deliveryCharge = this.deliveryCharges[this.booking.parcelDeliveryType as DeliveryType];
    const packingCharge = this.packingCharges[this.booking.parcelPackingPreference as PackingPreference];
    const subtotal = this.baseRate + weightCharge + deliveryCharge + packingCharge ;
    return +(subtotal * (1 + this.taxRate)).toFixed(2);
  }

  onCountryChange() {
    const selectedCountry = this.countries.find(c => c.name === this.user.country);
    this.states = selectedCountry ? selectedCountry.states : [];
    this.user.state = '';
    this.cities = [];
    this.user.city = '';
    this.pincodes = [];
    this.user.pincode = '';
    this.user.countryCode = selectedCountry ? selectedCountry.dialCode : '+91';
    this.booking.receiverAddress = this.buildReceiverAddress();
  }

  onStateChange() {
    const selectedState = this.states.find(s => s.name === this.user.state);
    this.cities = selectedState ? selectedState.cities : [];
    this.user.city = '';
    this.pincodes = [];
    this.user.pincode = '';
    this.booking.receiverAddress = this.buildReceiverAddress();
  }

  onCityChange() {
    const selectedCity = this.cities.find(city => city.name === this.user.city);
    this.pincodes = selectedCity ? selectedCity.pincodes : [];
    this.user.pincode = '';
    this.booking.receiverAddress = this.buildReceiverAddress();
  }

  onPincodeChange() {
    this.booking.receiverAddress = this.buildReceiverAddress();
    this.booking.receiverPin = this.user.pincode || this.booking.receiverPin;
  }

  // Sanitize receiver mobile input: keep digits only and limit to 10 characters
  onReceiverMobileInput() {
    if (this.booking && typeof this.booking.receiverMobile === 'string') {
      // remove non-digits then limit to 10 characters
      this.booking.receiverMobile = this.booking.receiverMobile.replace(/\D/g, '').slice(0, 10);
    }
  }

  buildReceiverAddress(): string {
    const { houseNumber, street, landmark, city, pincode, state, country } = this.user;
    let address = '';
    if (houseNumber) address += houseNumber + ', ';
    if (street) address += street + ', ';
    if (landmark) address += landmark + ', ';
    if (city) address += city + ', ';
    if (pincode) address += pincode + ', ';
    if (state) address += state + ', ';
    if (country) address += country;
    return address.replace(/\s*,\s*$/, '');
  }

  onSubmit() {
    // Build merged receiver address from user fields and ensure pincode present
    this.booking.receiverAddress = this.buildReceiverAddress();
    this.booking.receiverPin = this.user.pincode || this.booking.receiverPin;
    // Collect all validation errors so user can correct them in one pass
    const errors: string[] = [];

    // Required fields
    if (!this.booking.customerId) errors.push('Customer ID is required.');
    if (!this.booking.receiverName) errors.push('Receiver name is required.');
    if (!this.booking.receiverAddress) errors.push('Receiver address is required.');
    if (!this.booking.receiverPin) errors.push('Receiver pincode is required.');
    if (!this.booking.receiverMobile) errors.push('Receiver mobile is required.');
    const weightVal = Number(this.booking.parcelWeight || this.booking.parcelWeightInGram || 0);
    if (!(weightVal > 0)) errors.push('Parcel weight must be greater than 0.');
    if (!this.booking.parcelContentsDescription) errors.push('Parcel contents description is required.');
    if (!this.booking.parcelDeliveryType) errors.push('Parcel delivery type is required.');
    if (!this.booking.parcelPackingPreference) errors.push('Parcel packing preference is required.');
    if (!this.booking.parcelPickupTime) errors.push('Parcel pickup time is required.');
    if (!this.booking.parcelDropoffTime) errors.push('Parcel dropoff time is required.');

    // Times validation
    const timeErr = this.validateTimes();
    if (timeErr) errors.push(timeErr);

    // Receiver name validation (start/end with letter, at least 3 chars)
    // Name must start and end with an alphabet, allow single spaces between words, but no consecutive spaces
    const receiverNameRegex = /^[A-Za-z]+(?: [A-Za-z]+)*$/;
    if (this.booking.receiverName && (!receiverNameRegex.test(this.booking.receiverName) || this.booking.receiverName.length < 3)) {
      errors.push('Receiver name must be at least 3 characters, start/end with a letter, and not contain consecutive spaces.');
    }

    // Weight max check
    if (weightVal > this.MAX_PARCEL_WEIGHT) {
      errors.push(`Parcel weight cannot exceed ${this.MAX_PARCEL_WEIGHT.toLocaleString()} grams.`);
    }

    // Street and landmark checks: enforce alphanumeric start/end with single separators (space, hyphen, slash, comma)
    // and also require at least 3 alphabetic characters somewhere in the value (for readability/address quality).
    const addrPattern = /^[A-Za-z0-9]+(?:[ \-\/,][A-Za-z0-9]+)*$/;
    const atLeastThreeLetters = /(?=(.*[A-Za-z]){3,})/;
    const streetVal = String(this.user.street || '').trim();
    if (!addrPattern.test(streetVal)) {
      errors.push('Street must start and end with an alphanumeric character; middle parts may contain a single space, hyphen (-), slash (/), or comma (,).');
    } 

    const landmarkVal = String(this.user.landmark || '').trim();
    if (landmarkVal) {
      if (!addrPattern.test(landmarkVal)) {
        errors.push('Landmark must start and end with an alphanumeric character; middle parts may contain a single space, hyphen (-), slash (/), or comma (,).');
      } else if (!atLeastThreeLetters.test(landmarkVal)) {
        errors.push('Landmark must contain at least 3 alphabet characters if provided.');
      }
    }

    // Same-day distance constraint
    if (this.booking.parcelDeliveryType === 'sameday' && !this.canUseWithin24Hours()) {
      errors.push('Same-day delivery unavailable for distances greater than 100 km.');
    }

    if (errors.length > 0) {
      this.error = errors.join(' ');
      this.success = '';
      return;
    }
    this.parcelServiceCost = this.calculateAdminServiceCost();

    const parcelPaymentTime = new Date().toISOString();

    // Build payload factory so we can call it after fetching sender details (if needed)
    const buildAndSend = () => {
      const bookingPayload: any = {
        ...this.booking,
        // ensure numeric weight (prefer `parcelWeight` if provided)
        parcelWeightInGram: Number(this.booking.parcelWeightInGram) || Number(this.booking.parcelWeight) || 0,
        // ensure delivery/packing are lowercase (backend expects strings)
        parcelDeliveryType: (this.booking.parcelDeliveryType || '').toString().toLowerCase(),
        parcelPackingPreference: (this.booking.parcelPackingPreference || '').toString().toLowerCase(),
        parcelServiceCost: this.parcelServiceCost,
        parcelPaymentTime,
        senderName: this.selectedUser.name,
        senderAddress: this.selectedUser.address,
        // Include both legacy `senderContact` and backend-expected `senderMobile` (Officer endpoint expects `senderMobile`)
        senderContact: this.selectedUser.contact,
        senderMobile: this.selectedUser.contact,
        adminBooking: true
      };

      // Prefer customerId entered in form, otherwise use route query param
      const maybeCustomerIdFromQuery = this.route.snapshot.queryParamMap.get('customerId');
      bookingPayload.customerId = this.booking.customerId || maybeCustomerIdFromQuery || null;

      // Send to officer booking endpoint (correct backend path)
      this.http.post<any>('http://localhost:8081/api/officer/book', bookingPayload).subscribe(
        res => {
          if (res && res.bookingId) {
            this.bookingId = res.bookingId;
            this.success = 'Booking confirmed! Choose to pay now or later.';
            const amount = (res.parcelServiceCost !== undefined && res.parcelServiceCost !== null)
              ? res.parcelServiceCost
              : this.parcelServiceCost;
            // Show payment popup instead of instantly navigating
            this.pendingBookingId = res.bookingId;
            this.pendingPaymentAmount = amount;
            this.showPaymentPopup = true;
          } else {
            this.error = 'Booking failed, try again later.';
            this.success = '';
          }
        },
        err => {
          console.error('Office booking failed', err);
          // If booking failed because customer id is not registered, surface friendly message
          const backendMsg = err && err.error && (err.error.error || err.error.message);
          if (err && (err.status === 404 || (typeof backendMsg === 'string' && backendMsg.includes('Customer not found')))) {
            this.error = 'The entered customer ID must be registered.';
          } else {
            this.error = 'Booking failed. Please try again.';
          }
          this.success = '';
        }
      );
    };

    // If a customerId was entered, try to fetch sender details first so they are included in payload
    const cid = this.booking.customerId || this.route.snapshot.queryParamMap.get('customerId') || null;
    if (cid) {
      const profileUrl = `http://localhost:8081/api/profile/${encodeURIComponent(cid)}/profile`;
      this.http.get<any>(profileUrl).subscribe({
        next: (resp) => {
          if (resp) {
            const profile = resp.customer || resp.data || resp.profile || resp || {};
            this.selectedUser.name = profile.name || profile.customerName || profile.fullName || this.selectedUser.name;
            this.selectedUser.address = profile.address || profile.customerAddress || profile.userAddress || this.selectedUser.address;
            this.selectedUser.contact = profile.contact || profile.mobile || profile.mobileNumber || profile.customerContact || this.selectedUser.contact;
          }
          buildAndSend();
        },
        error: (err) => {
          // If backend indicates customer not found, show friendly message and stop
          const backendMsg = err && err.error && (err.error.error || err.error.message);
          if (err && (err.status === 404 || (typeof backendMsg === 'string' && backendMsg.includes('Customer not found')))) {
            this.error = 'The entered customer ID has to be registered.';
            this.success = '';
            return;
          }

          // fallback to another endpoint if profile not found or other transient error
          const alt = `http://localhost:8081/api/customers/${encodeURIComponent(cid)}`;
          this.http.get<any>(alt).subscribe({
            next: (resp2) => {
              if (resp2) {
                const profile = resp2 || {};
                this.selectedUser.name = profile.name || profile.customerName || this.selectedUser.name;
                this.selectedUser.address = profile.address || profile.customerAddress || this.selectedUser.address;
                this.selectedUser.contact = profile.contact || profile.mobile || this.selectedUser.contact;
              }
              buildAndSend();
            },
            error: (err2) => {
              // If alt endpoint explicitly reports customer not found, surface friendly message
              const backendMsg2 = err2 && err2.error && (err2.error.error || err2.error.message);
              if (err2 && (err2.status === 404 || (typeof backendMsg2 === 'string' && backendMsg2.includes('Customer not found')))) {
                this.error = 'The entered customer ID must be registered.';
                this.success = '';
                return;
              }
              // Couldn't fetch sender details; proceed with what we have
              buildAndSend();
            }
          });
        }
      });
    } else {
      // No customerId provided; send using current selectedUser values
      buildAndSend();
    }
  }

  onReset() {
    this.booking = {
      receiverName: '',
      receiverAddress: '',
      receiverPin: '',
      customerId: '',
      receiverMobile: '',
      parcelWeightInGram: 0,
      parcelWeight: 0,
      distanceKm: 0,
      parcelContentsDescription: '',
      parcelDeliveryType: '',
      parcelPackingPreference: '',
      parcelPickupTime: '',
      parcelDropoffTime: ''
    };
    this.user = {
      country: '',
      state: '',
      city: '',
      pincode: '',
      houseNumber: '',
      street: '',
      landmark: '',
      countryCode: '+91'
    };
    this.error = '';
    this.success = '';
    this.bookingId = '';
    this.parcelServiceCost = 0;
  }
}

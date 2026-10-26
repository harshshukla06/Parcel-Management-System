import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { Router, ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { NavbarComponent } from '../shared/navbar/navbar.component';

type DeliveryType = 'standard' | 'express' | 'sameday';
type PackingPreference = 'basic' | 'premium';

@Component({
  selector: 'app-bookings',
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule, RouterModule, NavbarComponent],
  templateUrl: './booking.component.html',
  styleUrls: ['./booking.component.css']
})
export class BookingComponent implements OnInit {
  currentUser = { name: '', address: '', contact: ''  };
  showProfileMenu: boolean = false;
  customerInitial: string = 'A';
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
            { name: 'Mumbai',
              pincodes: ['400001', '400002', '400003', '400004', '400005'] },
            { name: 'Pune',
              pincodes: ['411001', '411002', '411003', '411004', '411005'] },
            { name: 'Nagpur',
              pincodes: ['440001', '440002', '440003', '440004', '440005'] },
            { name: 'Nashik',
              pincodes: ['422001', '422002', '422003', '422004', '422005'] },
            { name: 'Aurangabad',
              pincodes: ['431001', '431002', '431003', '431004', '431005'] },
            { name: 'Solapur',
              pincodes: ['413001', '413002', '413003', '413004', '413005'] },
            { name: 'Kolhapur',
              pincodes: ['416001', '416002', '416003', '416004', '416005'] },
            { name: 'Amravati',
              pincodes: ['444601', '444602', '444603', '444604', '444605'] },
            { name: 'Nanded',
              pincodes: ['431601', '431602', '431603', '431604', '431605'] },
            { name: 'Jalgaon',
              pincodes: ['425001', '425002', '425003', '425004', '425005'] }
          ]
        },
        {
          name: 'Tamil Nadu',
          cities: [
            { name: 'Chennai', pincodes: ['600001', '600002', '600003', '600004', '600005'] },
            { name: 'Coimbatore', pincodes: ['641001', '641002', '641003', '641004', '641005'] },
            { name: 'Madurai', pincodes: ['625001', '625002', '625003', '625004', '625005'] },
            { name: 'Trichy', pincodes: ['620001', '620002', '620003', '620004', '620005'] },
            { name: 'Salem', pincodes: ['636001', '636002', '636003', '636004', '636005'] },
            { name: 'Vellore', pincodes: ['632001', '632002', '632003', '632004', '632005'] },
            { name: 'Erode', pincodes: ['638001', '638002', '638003', '638004', '638005'] },
            { name: 'Thoothukudi', pincodes: ['628001', '628002', '628003', '628004', '628005'] },
            { name: 'Cuddalore', pincodes: ['607001', '607002', '607003', '607004', '607005'] },
            { name: 'Tiruppur', pincodes: ['641601', '641602', '641603', '641604', '641605'] }
          ]
        },
        {
          name: 'Karnataka',
          cities: [
            { name: 'Bengaluru', pincodes: ['560001', '560002', '560003', '560004', '560005'] },
            { name: 'Mysuru', pincodes: ['570001', '570002', '570003', '570004', '570005'] },
            { name: 'Mangaluru', pincodes: ['575001', '575002', '575003', '575004', '575005'] },
            { name: 'Hubballi', pincodes: ['580001', '580002', '580003', '580004', '580005'] },
            { name: 'Belagavi', pincodes: ['590001', '590002', '590003', '590004', '590005'] },
            { name: 'Ballari', pincodes: ['583101', '583102', '583103', '583104', '583105'] },
            { name: 'Davangere', pincodes: ['577001', '577002', '577003', '577004', '577005'] },
            { name: 'Shivamogga', pincodes: ['577201', '577202', '577203', '577204', '577205'] },
            { name: 'Tumakuru', pincodes: ['572101', '572102', '572103', '572104', '572105'] },
            { name: 'Chitradurga', pincodes: ['577501', '577502', '577503', '577504', '577505'] }
          ]
        },
        {
          name: 'Gujarat',
          cities: [
            { name: 'Ahmedabad', pincodes: ['380001', '380002', '380003', '380004', '380005'] },
            { name: 'Surat', pincodes: ['395001', '395002', '395003', '395004', '395005'] },
            { name: 'Vadodara', pincodes: ['390001', '390002', '390003', '390004', '390005'] },
            { name: 'Rajkot', pincodes: ['360001', '360002', '360003', '360004', '360005'] },
            { name: 'Bhavnagar', pincodes: ['364001', '364002', '364003', '364004', '364005'] },
            { name: 'Jamnagar', pincodes: ['361001', '361002', '361003', '361004', '361005'] },
            { name: 'Gandhinagar', pincodes: ['382001', '382002', '382003', '382004', '382005'] },
            { name: 'Junagadh', pincodes: ['362001', '362002', '362003', '362004', '362005'] },
            { name: 'Anand', pincodes: ['388001', '388002', '388003', '388004', '388005'] },
            { name: 'Surendranagar', pincodes: ['363001', '363002', '363003', '363004', '363005'] }
          ]
        },
        {
          name: 'Rajasthan',
          cities: [
            { name: 'Jaipur', pincodes: ['302001', '302002', '302003', '302004', '302005'] },
            { name: 'Jodhpur', pincodes: ['342001', '342002', '342003', '342004', '342005'] },
            { name: 'Kota', pincodes: ['324001', '324002', '324003', '324004', '324005'] },
            { name: 'Bikaner', pincodes: ['334001', '334002', '334003', '334004', '334005'] },
            { name: 'Ajmer', pincodes: ['305001', '305002', '305003', '305004', '305005'] },
            { name: 'Udaipur', pincodes: ['313001', '313002', '313003', '313004', '313005'] },
            { name: 'Alwar', pincodes: ['301001', '301002', '301003', '301004', '301005'] },
            { name: 'Sikar', pincodes: ['332001', '332002', '332003', '332004', '332005'] },
            { name: 'Bhilwara', pincodes: ['311001', '311002', '311003', '311004', '311005'] },
            { name: 'Pali', pincodes: ['306401', '306402', '306403', '306404', '306405'] }
          ]
        },
        {
          name: 'West Bengal',
          cities: [
            { name: 'Kolkata', pincodes: ['700001', '700002', '700003', '700004', '700005'] },
            { name: 'Howrah', pincodes: ['711101', '711102', '711103', '711104', '711105'] },
            { name: 'Durgapur', pincodes: ['713201', '713202', '713203', '713204', '713205'] },
            { name: 'Asansol', pincodes: ['713301', '713302', '713303', '713304', '713305'] },
            { name: 'Siliguri', pincodes: ['734001', '734002', '734003', '734004', '734005'] },
            { name: 'Malda', pincodes: ['732101', '732102', '732103', '732104', '732105'] },
            { name: 'Berhampore', pincodes: ['742101', '742102', '742103', '742104', '742105'] },
            { name: 'Haldia', pincodes: ['721601', '721602', '721603', '721604', '721605'] },
            { name: 'Kharagpur', pincodes: ['721301', '721302', '721303', '721304', '721305'] },
            { name: 'Krishnanagar', pincodes: ['741101', '741102', '741103', '741104', '741105'] }
          ]
        },
        // 4 more: Punjab, Kerala, Bihar, Haryana (build similarly)
        {
          name: 'Punjab',
          cities: [
            { name: 'Amritsar', pincodes: ['143001','143002','143003','143004','143005'] },
            { name: 'Ludhiana', pincodes: ['141001','141002','141003','141004','141005'] },
            { name: 'Jalandhar', pincodes: ['144001','144002','144003','144004','144005'] },
            { name: 'Patiala', pincodes: ['147001','147002','147003','147004','147005'] },
            { name: 'Bathinda', pincodes: ['151001','151002','151003','151004','151005'] },
            { name: 'Mohali', pincodes: ['160055','160056','160057','160058','160059'] },
            { name: 'Hoshiarpur', pincodes: ['146001','146002','146003','146004','146005'] },
            { name: 'Kapurthala', pincodes: ['144601','144602','144603','144604','144605'] },
            { name: 'Moga', pincodes: ['142001','142002','142003','142004','142005'] },
            { name: 'Firozpur', pincodes: ['152001','152002','152003','152004','152005'] }
          ]
        },
        {
          name: 'Kerala',
          cities: [
            { name: 'Thiruvananthapuram', pincodes: ['695001','695002','695003','695004','695005'] },
            { name: 'Kochi', pincodes: ['682001','682002','682003','682004','682005'] },
            { name: 'Kozhikode', pincodes: ['673001','673002','673003','673004','673005'] },
            { name: 'Thrissur', pincodes: ['680001','680002','680003','680004','680005'] },
            { name: 'Alappuzha', pincodes: ['688001','688002','688003','688004','688005'] },
            { name: 'Kollam', pincodes: ['691001','691002','691003','691004','691005'] },
            { name: 'Palakkad', pincodes: ['678001','678002','678003','678004','678005'] },
            { name: 'Kottayam', pincodes: ['686001','686002','686003','686004','686005'] },
            { name: 'Kannur', pincodes: ['670001','670002','670003','670004','670005'] },
            { name: 'Pathanamthitta', pincodes: ['689645','689646','689647','689648','689649'] }
          ]
        },
        {
          name: 'Bihar',
          cities: [
            { name: 'Patna', pincodes: ['800001','800002','800003','800004','800005'] },
            { name: 'Gaya', pincodes: ['823001','823002','823003','823004','823005'] },
            { name: 'Bhagalpur', pincodes: ['812001','812002','812003','812004','812005'] },
            { name: 'Muzaffarpur', pincodes: ['842001','842002','842003','842004','842005'] },
            { name: 'Purnia', pincodes: ['854301','854302','854303','854304','854305'] },
            { name: 'Darbhanga', pincodes: ['846001','846002','846003','846004','846005'] },
            { name: 'Arrah', pincodes: ['802301','802302','802303','802304','802305'] },
            { name: 'Begusarai', pincodes: ['851101','851102','851103','851104','851105'] },
            { name: 'Katihar', pincodes: ['854105','854106','854107','854108','854109'] },
            { name: 'Munger', pincodes: ['811201','811202','811203','811204','811205'] }
          ]
        },
        {
          name: 'Haryana',
          cities: [
            { name: 'Faridabad', pincodes: ['121001','121002','121003','121004','121005'] },
            { name: 'Gurgaon', pincodes: ['122001','122002','122003','122004','122005'] },
            { name: 'Panipat', pincodes: ['132101','132102','132103','132104','132105'] },
            { name: 'Ambala', pincodes: ['133001','133002','133003','133004','133005'] },
            { name: 'Yamunanagar', pincodes: ['135001','135002','135003','135004','135005'] },
            { name: 'Rohtak', pincodes: ['124001','124002','124003','124004','124005'] },
            { name: 'Hisar', pincodes: ['125001','125002','125003','125004','125005'] },
            { name: 'Karnal', pincodes: ['132001','132002','132003','132004','132005'] },
            { name: 'Kurukshetra', pincodes: ['136118','136119','136120','136121','136122'] },
            { name: 'Sirsa', pincodes: ['125055','125056','125057','125058','125059'] }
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
            { name: 'Los Angeles', pincodes: ['90001', '90002', '90003', '90004', '90005'] },
            { name: 'San Francisco', pincodes: ['94101','94102','94103','94104','94105'] },
            { name: 'San Diego', pincodes: ['92101','92102','92103','92104','92105'] },
            { name: 'San Jose', pincodes: ['95101','95102','95103','95104','95105'] },
            { name: 'Fresno', pincodes: ['93701','93702','93703','93704','93705'] },
            { name: 'Sacramento', pincodes: ['95814','95815','95816','95817','95818'] },
            { name: 'Oakland', pincodes: ['94601','94602','94603','94604','94605'] },
            { name: 'Long Beach', pincodes: ['90802','90803','90804','90805','90806'] },
            { name: 'Bakersfield', pincodes: ['93301','93302','93303','93304','93305'] },
            { name: 'Anaheim', pincodes: ['92801','92802','92803','92804','92805'] }
          ]
        },
        // Add 9 more states and 10 cities each similarly for USA.
        // ...
        // For brevity, fill these as required.
      ]
    },
    {
      name: 'UK',
      dialCode: '+44',
      flag: '🇬🇧',
      phoneLengths: [10, 11],
      states: [
        {
          name: 'England',
          cities: [
            { name: 'London', pincodes: ['E1','E2','E3','E4','E5'] },
            { name: 'Manchester', pincodes: ['M1','M2','M3','M4','M5'] },
            // ... 8 more cities
          ]
        },
        // Add 9 more UK regions with 10 cities each.
      ]
    },
    {
      name: 'Australia',
      dialCode: '+61',
      flag: '🇦🇺',
      phoneLengths: [9, 10],
      states: [
        {
          name: 'New South Wales',
          cities: [
            { name: 'Sydney', pincodes: ['2000','2001','2002','2003','2004'] },
            // ... 9 more cities
          ]
        },
        // Add other 9 states like Victoria, Queensland, etc.
      ]
    },
    {
      name: 'Canada',
      dialCode: '+1',
      flag: '🇨🇦',
      phoneLengths: [10],
      states: [
        {
          name: 'Ontario',
          cities: [
            { name: 'Toronto', pincodes: ['M1B','M1C','M1E','M1G','M1H'] },
            // ... 9 more cities
          ]
        },
        // Add other 9 provinces, each with 10 cities.
      ]
    }
  ];

  states: any[] = [];
  cities: any[] = [];
  pincodes: any[] = [];

  // Combined user address fields for receiver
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
    receiverPin: '',
    receiverMobile: '',
    parcelWeight: 0,
    distanceKm: 0,
    parcelContentsDescription: '',
    parcelDeliveryType: '' as DeliveryType | '',
    parcelPackingPreference: '' as PackingPreference | '',
    parcelPickupTime: '',
    parcelDropoffTime: '',
    receiverAddress: '' // Populated on submit via merged fields
  };

  // Maximum allowed parcel weight in grams (reject above this)
  readonly MAX_PARCEL_WEIGHT = 19999000;

  // Charges breakdown shown in the UI
  charges = {
    base: 50,
    weightCharge: 0,
    deliveryCharge: 0,
    packingCharge: 0,
    subtotal: 0,
    tax: 0,
    total: 0
  };

  bookingId = '';
  error = '';
  success = '';
  successCost: number = 0;
  showBookingModal: boolean = false;
  sameDayNotice: string = '';

  constructor(private http: HttpClient, private router: Router) {}

  private isBrowser(): boolean {
    return typeof window !== 'undefined' && typeof window.localStorage !== 'undefined';
  }

  canUseWithin24Hours(): boolean {
    const d = Number(this.booking.distanceKm || 0);
    if (isNaN(d)) return true;
    return d <= 100;
  }

  navigateTo(path: string) {
    this.showProfileMenu = false;
    if (path === 'logout') {
      if (this.isBrowser()) {
        localStorage.clear();
      }
      this.router.navigate(['/']);
    } else if (path === 'home') {
      const isAdmin = this.isBrowser() ? localStorage.getItem('isadmin') : null;
      if (isAdmin === 'true') this.router.navigate(['/home-admin']);
      else this.router.navigate(['/home']);
    } else if (path === 'account-details') {
      this.router.navigate(['/account-details']);
    } else if (path === 'my-profile') {
      this.router.navigate(['/profile']);
    } else if (path === 'booking-service') {
      this.router.navigate(['/booking']);
    } else if (path === 'previous-bookings') {
      this.router.navigate(['/previous-bookings']);
    } else {
      this.router.navigate([path]);
    }
  }

  toggleProfileMenu() {
    this.showProfileMenu = !this.showProfileMenu;
  }
minPickupDateTime: string = '';
minDropoffDateTime: string = '';
  ngOnInit() {
    const name = this.isBrowser() ? (localStorage.getItem('customerName') || '') : '';
    const address = this.isBrowser() ? (localStorage.getItem('customerAddress') || '') : '';
    const contact = this.isBrowser() ? (localStorage.getItem('customerContact') || '') : '';
    this.currentUser = { name, address: address || 'Default address', contact: contact || 'Unknown' };
    if (name) {
      this.customerInitial = name.charAt(0).toUpperCase();
    }
    // If we have a customerId in localStorage, try to fetch fresh profile/address from backend
    const cid = this.isBrowser() ? localStorage.getItem('customerId') : null;
    if (cid) {
      this.loadCustomerFromApi(cid);
    }
    if (this.countries.length > 0) {
    this.user.countryCode = this.countries[0].dialCode;
  } else {
    this.user.countryCode = '+91'; // fallback default
  }
const now = new Date();
  const tomorrow = new Date(
    now.getFullYear(),
    now.getMonth(),
    now.getDate() + 1,
    0, 0, 0
  );

  // Format as 'YYYY-MM-DDTHH:MM' in local time
  const yyyy = tomorrow.getFullYear();
  const mm = String(tomorrow.getMonth() + 1).padStart(2, '0');
  const dd = String(tomorrow.getDate()).padStart(2, '0');
  const hh = '00';
  const min = '00';
  this.minPickupDateTime = `${yyyy}-${mm}-${dd}T${hh}:${min}`;
    this.computeCharges();
  }

  computeCharges() {
    const base = 50; // base service rate
    const weight = Number(this.booking.parcelWeight || 0); // grams

    // Weight charge: first 500g included; every additional 500g slab = ₹20
    // const extra = Math.max(0, weight - 500);
    // const weightSlabs = Math.ceil(extra / 500);
    // const weightCharge = weightSlabs > 0 ? weightSlabs * 20 : 0;
    const weightCharge = weight*0.02;

    // Delivery type charge
    let deliveryCharge = 0;
    switch (this.booking.parcelDeliveryType) {
      case 'standard':
        deliveryCharge = 30;
        break;
      case 'express':
        deliveryCharge = 80;
        break;
      case 'sameday':
        deliveryCharge = 150;
        break;
      default:
        deliveryCharge = 30;
    }

    // Packing charge
    let packingCharge = 0;
    if (this.booking.parcelPackingPreference === 'basic') packingCharge = 10;
    if (this.booking.parcelPackingPreference === 'premium') packingCharge = 30;

    const subtotal = base + weightCharge + deliveryCharge + packingCharge;
    const tax = +(subtotal * 0.05).toFixed(2); // 5% tax
    const total = +(subtotal + tax).toFixed(2);

    this.charges = {
      base,
      weightCharge,
      deliveryCharge,
      packingCharge,
      subtotal,
      tax,
      total
    };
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
    // If the selected delivery type is same-day but distance disallows it, clear selection and show notice
    if (this.booking.parcelDeliveryType === 'sameday' && !this.canUseWithin24Hours()) {
      this.booking.parcelDeliveryType = '';
      this.sameDayNotice = 'Same-day delivery unavailable for distances greater than 100 km.';
    } else {
      this.sameDayNotice = '';
    }
  if (!this.booking.parcelPickupTime || !this.booking.parcelDeliveryType) {
    this.minDropoffDateTime = '';
    return;
  }

  const pickupTime = new Date(this.booking.parcelPickupTime);
  let dropoffTime: Date;

    switch (this.booking.parcelDeliveryType) {
      case 'standard':
        // Standard: earliest dropoff allowed is pickup + 7 days
        dropoffTime = new Date(pickupTime);
        dropoffTime.setDate(pickupTime.getDate() + 7);
        this.minDropoffDateTime = this.formatDateTime(dropoffTime);
        break;

      case 'express':
        // Express: earliest dropoff allowed is pickup + 3 days
        dropoffTime = new Date(pickupTime);
        dropoffTime.setDate(pickupTime.getDate() + 3);
        this.minDropoffDateTime = this.formatDateTime(dropoffTime);
        break;

      case 'sameday':
        // Within 24 hours: earliest dropoff = pickup + 1 day
        dropoffTime = new Date(pickupTime.getTime() + 24 * 60 * 60 * 1000);
        this.minDropoffDateTime = this.formatDateTime(dropoffTime);
        // auto-fill dropoff to minimum for within-24 selection
        this.booking.parcelDropoffTime = this.minDropoffDateTime;
        break;

      default:
        this.minDropoffDateTime = '';
        break;
    }
  
    // Recompute price breakdown whenever delivery type or pickup time changes
    // Auto-fill dropoff to the computed minimum if user hasn't set it or it's before the minimum
    if (this.minDropoffDateTime) {
      try {
        const currentDrop = this.booking.parcelDropoffTime ? new Date(this.booking.parcelDropoffTime) : null;
        const minDrop = new Date(this.minDropoffDateTime);
        if (!currentDrop || currentDrop < minDrop) {
          this.booking.parcelDropoffTime = this.minDropoffDateTime;
        }
      } catch (e) {
        // ignore parse errors and leave dropoff as-is
      }
    }

    this.computeCharges();
  }

  /**
   * Validate pickup and dropoff times. Returns null when valid, otherwise an error string.
   */
  private validateTimes(): string | null {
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

    // If a minimum dropoff is enforced by delivery type, ensure it's respected
    if (this.minDropoffDateTime) {
      const minDrop = new Date(this.minDropoffDateTime);
      if (dropoff < minDrop) {
        return `Dropoff must be on or after ${this.minDropoffDateTime} (required for selected delivery type).`;
      }
    }

    return null;
  }

  onDistanceChange() {
    // Keep UI consistent when user changes distance
    if (!this.canUseWithin24Hours() && this.booking.parcelDeliveryType === 'sameday') {
      this.booking.parcelDeliveryType = '';
      this.sameDayNotice = 'Same-day delivery unavailable for distances greater than 100 km.';
    } else {
      this.sameDayNotice = '';
    }
    this.computeCharges();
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
  }

  onStateChange() {
    const selectedState = this.states.find(s => s.name === this.user.state);
    this.cities = selectedState ? selectedState.cities : [];
    this.user.city = '';
    this.pincodes = [];
    this.user.pincode = '';
  }

  onCityChange() {
    const selectedCity = this.cities.find(city => city.name === this.user.city);
    this.pincodes = selectedCity ? selectedCity.pincodes : [];
    this.user.pincode = '';
  }

  onPincodeChange() {
    // Keep booking.receiverPin in sync with the single pincode select (`user.pincode`).
    this.booking.receiverPin = this.user.pincode;
  }

  // Prefer explicit endpoints supported by backend. Try in this order:
  // 1) /api/profile/{id}/profile (CustomerController)
  // 2) /api/officer/customer-info?customerId={id} (Officer_BookingController prefill)
  // 3) fallback: /api/customers/{id} or /api/customer/{id} if present
  private async loadCustomerFromApi(customerId: string) {
    const base = 'http://localhost:8081';

    const tryProfile = () => this.http.get<any>(`${base}/api/profile/${encodeURIComponent(customerId)}/profile`).toPromise();
    const tryOfficer = () => this.http.get<any>(`${base}/api/officer/customer-info?customerId=${encodeURIComponent(customerId)}`).toPromise();
    const tryCustomers = () => this.http.get<any>(`${base}/api/customers/${encodeURIComponent(customerId)}`).toPromise();
    const tryCustomer = () => this.http.get<any>(`${base}/api/customer/${encodeURIComponent(customerId)}`).toPromise();

    const trySequence = [tryProfile, tryOfficer, tryCustomers, tryCustomer];

    for (const fn of trySequence) {
      try {
        const resp: any = await fn();
        if (!resp) continue;

        // normalize response to name/address/contact
        const name = resp.name || resp.customerName || resp.customer_name || resp.fullName || resp.customerName || resp.customer_name || '';
        const address = resp.address || resp.customerAddress || resp.addressLine || resp.customer_address || '';
        const contact = resp.contact || resp.mobile || resp.mobileNumber || resp.phone || resp.userContact || '';

        if (name || address || contact) {
          this.currentUser = {
            name: name || this.currentUser.name,
            address: address || this.currentUser.address,
            contact: contact || this.currentUser.contact
          };
          if (this.isBrowser()) {
            if (this.currentUser.name) localStorage.setItem('customerName', this.currentUser.name);
            if (this.currentUser.address) localStorage.setItem('customerAddress', this.currentUser.address);
            if (this.currentUser.contact) localStorage.setItem('customerContact', this.currentUser.contact);
          }
          if (this.currentUser.name) this.customerInitial = this.currentUser.name.charAt(0).toUpperCase();
          return; // success; stop trying other endpoints
        }
      } catch (e) {
        // ignore and continue to next endpoint
        continue;
      }
    }

    // If we reached here, nothing returned useful — leave currentUser as-is
    return;
  }
  /**
   * Creates merged receiver address string from all individual fields.
   */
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
    return address.replace(/\s*,\s*$/, '');  // Remove trailing comma
  }

  /**
   * Form submission handler
   */
  onSubmit() {
    // Merge all address fields into one before sending to backend
    this.booking.receiverAddress = this.buildReceiverAddress();

    if (
      !this.booking.receiverName ||
      !this.booking.receiverAddress ||
      !this.user.country ||
      !this.user.state ||
      !this.user.city ||
      !this.user.pincode ||
      !this.user.houseNumber ||
      !this.user.street ||
      this.booking.distanceKm === null || this.booking.distanceKm === undefined ||
      !this.booking.receiverPin ||
      !this.booking.receiverMobile ||
      this.booking.parcelWeight <= 0 ||
      !this.booking.parcelContentsDescription ||
      !this.booking.parcelDeliveryType ||
      !this.booking.parcelPackingPreference ||
      !this.booking.parcelPickupTime ||
      !this.booking.parcelDropoffTime
    ) {
      this.error = 'Please fill in all required fields.';
      this.success = '';
      return;
    }

    this.error = '';

    // Validate pickup/dropoff times before submitting
    const timeErr = this.validateTimes();
    if (timeErr) {
      this.error = timeErr;
      this.success = '';
      return;
    }

    // Additional field-level validations
    const receiverNameRegex = /^[A-Za-z][A-Za-z\s]*[A-Za-z]$/;
    if (!receiverNameRegex.test(this.booking.receiverName) || this.booking.receiverName.length < 3) {
      this.error = 'Receiver name must be at least 3 characters and start/end with a letter.';
      this.success = '';
      return;
    }

    // Weight max check
    if (Number(this.booking.parcelWeight) > this.MAX_PARCEL_WEIGHT) {
      this.error = `Parcel weight cannot exceed ${this.MAX_PARCEL_WEIGHT.toLocaleString()} grams.`;
      this.success = '';
      return;
    }

    // Street and landmark checks: require at least 3 alphabet characters
    const minThreeLetters = /^(?=(.*[A-Za-z]){3,})[A-Za-z ,]+$/;
    if (!minThreeLetters.test(this.user.street)) {
      this.error = 'Street must contain at least 3 alphabet characters and only letters, spaces, commas.';
      this.success = '';
      return;
    }
    if (this.user.landmark && !minThreeLetters.test(this.user.landmark)) {
      this.error = 'Landmark must contain at least 3 alphabet characters if provided.';
      this.success = '';
      return;
    }

    // Construct backend payload
    const payload = {
      customerId: this.isBrowser() ? localStorage.getItem('customerId') : null,
      senderName: this.currentUser.name,
      senderAddress: this.currentUser.address,
      senderContact: this.currentUser.contact,
      receiverName: this.booking.receiverName,
      receiverAddress: this.booking.receiverAddress,
      receiverPin: this.booking.receiverPin,
      receiverMobile: this.booking.receiverMobile,
      countryCode: this.user.countryCode.trim(),
      parcelWeightInGram: this.booking.parcelWeight,
      distanceKm: this.booking.distanceKm,
      parcelContentsDescription: this.booking.parcelContentsDescription,
      parcelDeliveryType: this.booking.parcelDeliveryType,
      parcelPackingPreference: this.booking.parcelPackingPreference,
      parcelPickupTime: this.booking.parcelPickupTime,
      parcelDropoffTime: this.booking.parcelDropoffTime
    };

    this.http.post<any>('http://localhost:8081/api/bookings', payload).subscribe(
      res => {
        if (res.bookingId) {
          this.bookingId = res.bookingId;
          this.success = res.message || 'Booking successful!';
          this.successCost = res.parcelServiceCost;
          // Show modal with booking id and allow user to go to payment immediately
          this.showBookingModal = true;
        } else {
          this.error = 'Booking failed, try again later.';
          this.success = '';
        }
      },
      err => {
        this.error = 'Booking failed. Please try again.';
        this.success = '';
      }
    );
  }

  onReset() {
    this.booking = {
      receiverName: '',
      receiverPin: '',
      receiverMobile: '',
      parcelWeight: 0,
      distanceKm: 0,
      parcelContentsDescription: '',
      parcelDeliveryType: '',
      parcelPackingPreference: '',
      parcelPickupTime: '',
      parcelDropoffTime: '',
      receiverAddress: ''
    };
    this.user = {
      country: '',
      state: '',
      city: '',
      pincode: '',
      houseNumber: '',
      street: '',
      landmark: '',
      countryCode: '' 

      
    };
    this.error = '';
    this.success = '';
    this.bookingId = '';
    this.successCost = 0;
    this.computeCharges();
  }

  goToPaymentForBooking() {
    // Close modal and navigate to payment with bookingId and amount
    this.showBookingModal = false;
    if (!this.bookingId) return;
    this.router.navigate(['/payment'], {
      state: {
        bookingId: this.bookingId,
        amount: this.successCost || this.charges.total
      }
    });
  }

  closeBookingModal() {
    this.showBookingModal = false;
  }
}

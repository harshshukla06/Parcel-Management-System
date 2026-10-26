import { Component, ViewChild } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { FormsModule, NgForm } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule],
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css']
})
export class RegisterComponent {
  @ViewChild('registerForm') registerForm!: NgForm;
  formSubmitted = false;
  user = {
    customerName: '',
    countryCode: '+91',
    mobileNumber: '',
    email: '',
    country: '',
    state: '',
    city: '',
    pincode: '',
    houseNumber: '', 
    addressLine: '',
    street: '',
    landmark: '',
    password: '',
    confirmPassword: '',
    receiveUpdates: false
  };

  registeredId: string | null = null;
  error: string = '';
  showSuccessModal = false;
  phoneLengthError = false;
  passwordError = false;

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
  pincodes: string[] = [];


  constructor(private http: HttpClient, private router: Router) {}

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
passwordErrors = {
  uppercase: true,
  lowercase: true,
  digit: true,
  specialChar: true,
  length: true
};

onPasswordInput() {
  const pwd = this.user.password || '';

  this.passwordErrors.uppercase = !/[A-Z]/.test(pwd);
  this.passwordErrors.lowercase = !/[a-z]/.test(pwd);
  this.passwordErrors.digit = !/[0-9]/.test(pwd);
  this.passwordErrors.specialChar = !/[!@#$%^&*(),.?":{}|<>]/.test(pwd);
  this.passwordErrors.length = pwd.length < 8;
}

get passwordsMatch(): boolean {
  return this.user.password === this.user.confirmPassword;
}
validateAddressFields(): string | null {
    const houseNum = Number(this.user.houseNumber); // House number as number
    if (
      !this.user.houseNumber ||
      isNaN(houseNum) ||
      houseNum < 1 ||
      houseNum > 10000
    ) {
      return 'House number must be between 1 and 10000.';
    }

    if (
      !this.user.street ||
      !/^[A-Za-z ,]+$/.test(this.user.street)
    ) {
      return 'Street must contain only letters, spaces, and commas.';
    }

    if (
      this.user.landmark &&
      !/^[A-Za-z ,]+$/.test(this.user.landmark)
    ) {
      return 'Landmark must contain only letters, spaces, and commas.';
    }

    return null;
  }
  onSubmit() {
  this.error = '';
  this.phoneLengthError = false;
  this.formSubmitted = true;

  // If the template-driven form is invalid, mark controls touched so per-field messages appear
  if (this.registerForm && this.registerForm.invalid) {
    Object.values(this.registerForm.controls).forEach((ctrl: any) => {
      try { ctrl.control?.markAsTouched(); } catch { /* ignore */ }
      try { ctrl.markAsTouched?.(); } catch { /* ignore */ }
    });
    // Show a generic message asking the user to complete required details
    this.error = 'Please complete all required fields.';
    return;
  }

  // Validating address fields
  const addressErr = this.validateAddressFields();
  if (addressErr) {
    this.error = addressErr;
    return;
  }

  // Enforce gmail-only email addresses (defensive check in TS)
  // Email validity is handled by the input type="email" control; accept any valid email

  // Phone number length validation
  const selectedCountry = this.countries.find(c => c.dialCode === this.user.countryCode);
  if (selectedCountry) {
    const lengthValid = selectedCountry.phoneLengths.includes(this.user.mobileNumber.trim().length);
    if (!lengthValid) {
      this.phoneLengthError = true;
      this.error = 'Invalid phone number length for selected country.';
      return;
    }
  }
 
  if (!this.passwordsMatch) {
    this.error = 'Password and Confirm Password do not match.';
    return;
  }

  // Address merge for backend (keep order: house no, street, landmark (if any), city, pincode, state, country)
  let mergedAddress = `${this.user.houseNumber}, ${this.user.street}`;
  if (this.user.landmark && this.user.landmark.trim()) {
    mergedAddress += `, ${this.user.landmark.trim()}`;
  }
  mergedAddress += `, ${this.user.city}, ${this.user.pincode}, ${this.user.state}, ${this.user.country}`;
  this.user.addressLine = mergedAddress;

  const payload = {
    customerName: this.user.customerName.trim(),
    email: this.user.email.trim(),
    countryCode: this.user.countryCode.trim(),
    mobileNumber: this.user.mobileNumber.trim(),
    // backend expects a single `address` field (full postal address)
    address: this.user.addressLine,
    password: this.user.password,
    confirmPassword: this.user.confirmPassword
  };

  this.http.post<any>('http://localhost:8081/api/auth/register', payload).subscribe(
    (res) => {
      if (res.customerId && res.customerName) {
        this.registeredId = res.customerId;
        this.showSuccessModal = true;

        localStorage.setItem('customerId', res.customerId);
        localStorage.setItem('customerName', res.customerName);
        localStorage.setItem('customerEmail', payload.email);
        localStorage.setItem('customerContact', payload.mobileNumber);
        localStorage.setItem('customerCountry', this.user.country);
        localStorage.setItem('customerState', this.user.state);
        localStorage.setItem('customerCity', this.user.city);
        localStorage.setItem('customerPincode', this.user.pincode);
        localStorage.setItem('customerAddress', this.user.addressLine);

      } else if (res.message) {
        this.error = res.message;
      } else {
        this.error = 'Registration failed. Please try again.';
      }
    },
    (err) => {
      // Try to surface backend validation messages when available
      const backendMsg = err?.error?.message || err?.error || null;
      if (backendMsg) {
        this.error = typeof backendMsg === 'string' ? backendMsg : JSON.stringify(backendMsg);
      } else {
        this.error = 'Registration failed. Please try again.';
      }
    }
  );
}

  validatePassword(password: string): boolean {
    // Fixed regex for strong password
    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*\W).{8,}$/;
    return passwordRegex.test(password);
  }

  onReset() {
    this.user = {
    customerName: '',
    countryCode: '+91',
    mobileNumber: '',
    email: '',
    country: '',
    state: '',
    city: '',
    pincode: '',
    houseNumber: '',
    street: '',
    landmark: '',
    addressLine: '', // <-- Add this line here
    password: '',
    confirmPassword: '',
    receiveUpdates: false
  };
    this.registeredId = null;
    this.error = '';
    this.phoneLengthError = false;
    this.passwordError = false;
    this.states = [];
    this.cities = [];
    this.pincodes = [];
  }

  goToLogin() {
    this.router.navigate(['/login']);
  }
}
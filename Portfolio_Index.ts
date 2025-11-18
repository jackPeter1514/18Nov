import { Component, signal, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';

// Define the component and embed the template and styles directly.
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  template: `
    <!-- Font Awesome Link for Icons (must be included in the environment or base HTML) -->
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0-beta3/css/all.min.css">
    
    <div class="dashboard-container">
      <!-- Header/Top Nav -->
      <header class="header">
          <div class="logo">UF <strong>UrbanFix Partners</strong></div>
          <div class="user-info">
              <span>Welcome, John Doe</span>
              <span class="separator">|</span>
              <a href="#" class="logout"><i class="fas fa-sign-out-alt"></i> Logout</a>
          </div>
      </header>

      <!-- Main Content Area -->
      <div class="main-content">
          <!-- Sidebar Navigation -->
          <nav class="sidebar">
              <ul>
                  <!-- Static Links -->
                  <li class="nav-item"><a href="#"><i class="fas fa-home"></i> Dashboard</a></li>
                  <li class="nav-item"><a href="#"><i class="fas fa-user-circle"></i> Profile</a></li>
                  <li class="nav-item"><a href="#"><i class="fas fa-wrench"></i> Manage Services</a></li>

                  <!-- Link 1: My Bookings - Conditional Class Binding -->
                  <li class="nav-item" [class.active-link]="activeView() === 'bookings'">
                      <a (click)="switchView('bookings')">
                          <i class="fas fa-book-open"></i> My Bookings <span class="count">5</span>
                      </a>
                  </li>
                  
                  <!-- Link 2: Portfolio - Conditional Class Binding -->
                  <li class="nav-item" [class.active-link]="activeView() === 'portfolio'">
                      <a (click)="switchView('portfolio')">
                          <i class="fas fa-images"></i> Portfolio <span class="count">3</span>
                      </a>
                  </li>

                  <!-- Static Links -->
                  <li class="nav-item"><a href="#"><i class="fas fa-dollar-sign"></i> Earnings</a></li>
                  <li class="nav-item"><a href="#"><i class="fas fa-star"></i> Reviews</a></li>
                  <li class="nav-item"><a href="#"><i class="fas fa-bell"></i> Notifications <span class="count">3</span></a></li>
                  <li class="nav-item"><a href="#"><i class="fas fa-life-ring"></i> Support</a></li>
              </ul>
          </nav>

          <!-- Content Panel 1 - MY BOOKINGS (Using Angular @if for visibility) -->
          @if (activeView() === 'bookings') {
            <div class="content-panel">
                <h2>My Bookings</h2>
                <p class="subtitle">Manage and track all your service bookings</p>

                <div class="booking-controls">
                    <div class="search-bar">
                        <i class="fas fa-search"></i>
                        <input type="text" placeholder="Search by client name, service, or booking ID...">
                    </div>
                    <div class="time-filter">
                        <select>
                            <option>All time</option>
                        </select>
                        <i class="fas fa-chevron-down"></i>
                    </div>
                </div>

                <!-- Booking Tabs -->
                <div class="booking-tabs">
                    <span class="tab active-tab">All (5)</span>
                    <span class="tab">Pending (1)</span>
                    <span class="tab">Upcoming (2)</span>
                    <span class="tab">Completed (1)</span>
                    <span class="tab">Cancelled (1)</span>
                </div>

                <!-- Booking List Items -->
                <div class="booking-list">
                    <!-- 1. Priya Sharma (Pending) -->
                    <div class="booking-card">
                        <div class="card-left">
                            <div class="client-info">
                                <h3>Priya Sharma <span class="status pending">Pending</span></h3>
                                <p>Bathroom Deep Cleaning</p>
                                <p class="date-time"><i class="far fa-calendar-alt"></i> Thu, 23 Jan, 2025</p>
                                <p class="location"><i class="fas fa-map-marker-alt"></i> 123, Park Street, Andheri West, Mumbai - 400058</p>
                                <p class="contact"><i class="fas fa-phone-alt"></i> +91 98765 43210</p>
                            </div>
                            <div class="special-instructions">
                                <p>Special Instructions:</p>
                                <p>Please bring extra cleaning supplies</p>
                            </div>
                            <div class="update-status">
                                <span>Update Status:</span>
                                <select>
                                    <option>Pending</option>
                                </select>
                            </div>
                        </div>
                        <div class="card-right">
                            <span class="time-slot"><i class="far fa-clock"></i> 10:00 AM</span>
                            <span class="price">₹899</span>
                        </div>
                    </div>

                    <!-- 2. Rahul Mehta (Confirmed) -->
                    <div class="booking-card">
                        <div class="card-left">
                            <div class="client-info">
                                <h3>Rahul Mehta <span class="status confirmed">Confirmed</span></h3>
                                <p>Kitchen Cleaning</p>
                                <p class="date-time"><i class="far fa-calendar-alt"></i> Thu, 23 Jan, 2025</p>
                                <p class="location"><i class="fas fa-map-marker-alt"></i> 456, Main Road, Bandra, Mumbai - 400050</p>
                                <p class="contact"><i class="fas fa-phone-alt"></i> +91 87654 32109</p>
                            </div>
                            <div class="update-status">
                                <span>Update Status:</span>
                                <select>
                                    <option>Confirmed</option>
                                </select>
                            </div>
                        </div>
                        <div class="card-right">
                            <span class="time-slot"><i class="far fa-clock"></i> 2:00 PM</span>
                            <span class="price">₹1,299</span>
                        </div>
                    </div>

                    <!-- 3. Anjali Patel (Confirmed) -->
                    <div class="booking-card">
                        <div class="card-left">
                            <div class="client-info">
                                <h3>Anjali Patel <span class="status confirmed">Confirmed</span></h3>
                                <p>Full House Cleaning</p>
                                <p class="date-time"><i class="far fa-calendar-alt"></i> Fri, 24 Jan, 2025</p>
                                <p class="location"><i class="fas fa-map-marker-alt"></i> 789, Hill View, Powai, Mumbai - 400076</p>
                                <p class="contact"><i class="fas fa-phone-alt"></i> +91 76543 21098</p>
                            </div>
                            <div class="update-status">
                                <span>Update Status:</span>
                                <select>
                                    <option>Confirmed</option>
                                </select>
                            </div>
                        </div>
                        <div class="card-right">
                            <span class="time-slot"><i class="far fa-clock"></i> 11:00 AM</span>
                            <span class="price">₹2,499</span>
                        </div>
                    </div>

                    <!-- 4. Vikram Singh (Completed) -->
                    <div class="booking-card">
                        <div class="card-left">
                            <div class="client-info">
                                <h3>Vikram Singh <span class="status completed">Completed</span></h3>
                                <p>Bathroom Deep Cleaning</p>
                                <p class="date-time"><i class="far fa-calendar-alt"></i> Sat, 18 Jan, 2025</p>
                                <p class="location"><i class="fas fa-map-marker-alt"></i> 321, Lake Side, Goregaon, Mumbai - 400063</p>
                                <p class="contact"><i class="fas fa-phone-alt"></i> +91 65432 10987</p>
                            </div>
                            <div class="update-status">
                                <span>Update Status:</span>
                                <select>
                                    <option>Completed</option>
                                </select>
                            </div>
                        </div>
                        <div class="card-right">
                            <span class="time-slot"><i class="far fa-clock"></i> 9:00 AM</span>
                            <span class="price">₹899</span>
                        </div>
                    </div>

                    <!-- 5. Neha Gupta (Cancelled) -->
                    <div class="booking-card cancelled-card">
                        <div class="card-left">
                            <div class="client-info">
                                <h3>Neha Gupta <span class="status cancelled">Cancelled</span></h3>
                                <p>Kitchen Cleaning</p>
                                <p class="date-time"><i class="far fa-calendar-alt"></i> Wed, 15 Jan, 2025</p>
                                <p class="location"><i class="fas fa-map-marker-alt"></i> 454, Garden View, Malad, Mumbai - 400064</p>
                            </div>
                            <div class="special-instructions">
                                <p>Special Instructions:</p>
                                <p>Cancelled due to emergency</p>
                            </div>
                        </div>
                        <div class="card-right">
                            <span class="time-slot"><i class="far fa-clock"></i> 3:00 PM</span>
                            <span class="price">₹1,299</span>
                        </div>
                    </div>
                </div>
            </div>
          }

          <!-- Content Panel 2 - PORTFOLIO (Using Angular @if for visibility) -->
          @if (activeView() === 'portfolio') {
            <div class="content-panel">
                <button class="upload-btn"><i class="fas fa-upload"></i> Upload Photos</button>
                <h2>Service Portfolio</h2>
                <p class="subtitle">Showcase your work with high-quality images</p>
                

                <div class="tips-box">
                    <h3>Tips for Great Portfolio Images</h3>
                    <ul>
                        <li>Use <strong>high-resolution images</strong> (minimum 1200x800 pixels)</li>
                        <li>Show <strong>before and after shots</strong> when possible</li>
                        <li>Ensure <strong>good lighting and clear focus</strong></li>
                        <li>Include a <strong>variety of your work</strong> across different projects</li>
                        <li>Add <strong>descriptive captions</strong> to help customers understand your work</li>
                    </ul>
                </div>

                <h3>Your Portfolio (3 photos)</h3>

                <div class="photo-grid">
                    <div class="photo-card">
                        <img src="https://placehold.co/400x200/cccccc/ffffff?text=Bathroom+Deep+Clean" alt="Bathroom Deep Cleaning">
                        <div class="photo-details">
                            <p>Bathroom deep cleaning - Before and After</p>
                            <small>Uploaded: 10/01/2025</small>
                        </div>
                    </div>
                    <div class="photo-card">
                        <img src="https://placehold.co/400x200/cccccc/ffffff?text=Kitchen+Renovation" alt="Kitchen Renovation">
                        <div class="photo-details">
                            <p>Kitchen renovation completed</p>
                            <small>Uploaded: 14/01/2025</small>
                        </div>
                    </div>
                    <div class="photo-card">
                        <img src="https://placehold.co/400x200/cccccc/ffffff?text=Interior+Painting" alt="Living Room Interior Painting">
                        <div class="photo-details">
                            <p>Living room interior painting</p>
                            <small>Uploaded: 12/01/2025</small>
                        </div>
                    </div>
                </div>
            </div>
          }
      </div>
    </div>
  `,
  styles: [`
    /* General Reset and Base Styles */
    * {
        box-sizing: border-box;
        margin: 0;
        padding: 0;
    }

    :host {
        display: block;
        height: 100vh;
    }

    body {
        font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
        background-color: #f4f7f9;
        color: #333;
        line-height: 1.6;
        overflow: hidden; 
    }

    /* --- Dashboard Layout --- */
    .dashboard-container {
        display: grid;
        grid-template-rows: 60px 1fr; /* Header height and remaining space */
        height: 100vh;
    }

    /* Header/Top Navigation */
    .header {
        grid-row: 1;
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 0 25px;
        background-color: #ffffff;
        box-shadow: 0 1px 4px rgba(0, 0, 0, 0.05);
        z-index: 10;
    }

    .logo {
        font-size: 18px;
        font-weight: 600;
        color: #4CAF50; /* A distinct brand color */
    }

    .logo strong {
        font-weight: 800;
    }

    .user-info {
        font-size: 14px;
        color: #555;
        display: flex;
        align-items: center;
    }

    .user-info .separator {
        margin: 0 10px;
        color: #ccc;
    }

    .logout {
        color: #555;
        text-decoration: none;
        transition: color 0.2s;
    }

    .logout:hover {
        color: #000;
    }

    .logout i {
        margin-right: 5px;
    }

    /* Main Content Area (Sidebar + Content) */
    .main-content {
        grid-row: 2;
        display: flex;
    }

    /* Sidebar Navigation */
    .sidebar {
        width: 250px;
        background-color: #ffffff;
        padding-top: 20px;
        box-shadow: 2px 0 5px rgba(0, 0, 0, 0.05);
        flex-shrink: 0;
        height: 100%;
        overflow-y: auto;
    }

    .sidebar ul {
        list-style: none;
    }

    .nav-item {
        position: relative;
        padding: 0;
    }

    .nav-item a {
        display: flex;
        align-items: center;
        padding: 12px 25px;
        text-decoration: none;
        color: #444;
        font-size: 15px;
        font-weight: 500;
        transition: background-color 0.2s, color 0.2s;
        cursor: pointer;
    }

    .nav-item a i {
        margin-right: 12px;
        width: 20px;
        text-align: center;
    }

    .nav-item:hover a:not(.active-link a) {
        background-color: #f0f0f0;
    }

    /* Dynamic Active Link State (Managed by Angular class binding) */
    .nav-item.active-link a {
        background-color: #e6f7e6; /* Light Green */
        color: #4CAF50; /* Darker Green */
        border-left: 3px solid #4CAF50;
        padding-left: 22px; /* Adjust for border */
    }

    .nav-item .count {
        background-color: #F44336; /* Red circle */
        color: white;
        font-size: 11px;
        font-weight: 700;
        padding: 2px 6px;
        border-radius: 50%;
        margin-left: auto;
        min-width: 20px;
        text-align: center;
        line-height: 1;
    }

    /* Content Panel Styling */
    .content-panel {
        flex-grow: 1;
        padding: 30px;
        overflow-y: auto;
    }

    .content-panel h2 {
        font-size: 24px;
        font-weight: 600;
        margin-bottom: 5px;
    }

    .content-panel .subtitle {
        font-size: 14px;
        color: #777;
        margin-bottom: 25px;
    }

    /* --- MY BOOKINGS View Styles --- */
    .booking-controls {
        display: flex;
        gap: 15px;
        margin-bottom: 20px;
    }

    .search-bar {
        flex-grow: 1;
        position: relative;
        background-color: #fff;
        border: 1px solid #ddd;
        border-radius: 4px;
        padding: 8px 15px;
        display: flex;
        align-items: center;
    }

    .search-bar i {
        color: #999;
        margin-right: 10px;
    }

    .search-bar input {
        flex-grow: 1;
        border: none;
        outline: none;
        font-size: 14px;
        background: transparent;
    }

    .time-filter {
        position: relative;
        background-color: #fff;
        border: 1px solid #ddd;
        border-radius: 4px;
        min-width: 120px;
    }

    .time-filter select {
        width: 100%;
        padding: 8px 30px 8px 15px;
        border: none;
        outline: none;
        background: transparent;
        appearance: none;
        cursor: pointer;
    }

    .time-filter i {
        position: absolute;
        right: 10px;
        top: 50%;
        transform: translateY(-50%);
        color: #999;
        pointer-events: none;
        font-size: 12px;
    }

    /* Booking Tabs */
    .booking-tabs {
        display: flex;
        border-bottom: 1px solid #ddd;
        margin-bottom: 20px;
    }

    .tab {
        padding: 10px 20px;
        cursor: pointer;
        font-weight: 500;
        color: #555;
        transition: color 0.2s, border-bottom 0.2s;
        font-size: 15px;
    }

    .active-tab {
        color: #4CAF50;
        border-bottom: 2px solid #4CAF50;
        font-weight: 600;
    }

    /* Booking Cards */
    .booking-list {
        display: flex;
        flex-direction: column;
        gap: 15px;
    }

    .booking-card {
        background-color: #fff;
        border: 1px solid #eee;
        border-radius: 6px;
        padding: 20px 25px;
        display: flex;
        justify-content: space-between;
        box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05);
        position: relative;
    }

    .booking-card:not(.cancelled-card)::after {
        content: '';
        position: absolute;
        bottom: -8px;
        left: 20px;
        right: 20px;
        height: 1px;
        background-color: #f0f0f0;
    }

    .booking-card:last-of-type::after {
        display: none;
    }

    .card-left {
        flex-grow: 1;
    }

    .card-right {
        flex-shrink: 0;
        text-align: right;
        display: flex;
        flex-direction: column;
        gap: 10px;
    }

    .client-info h3 {
        font-size: 16px;
        font-weight: 600;
        margin-bottom: 5px;
        display: flex;
        align-items: center;
    }

    .client-info h3 .status {
        font-size: 12px;
        padding: 2px 8px;
        border-radius: 3px;
        font-weight: 500;
        margin-left: 10px;
    }

    .status.pending {
        background-color: #fff9c4;
        color: #fbc02d;
    }

    .status.confirmed {
        background-color: #e0f7fa;
        color: #00bcd4;
    }

    .status.completed {
        background-color: #e8f5e9;
        color: #4caf50;
    }

    .status.cancelled {
        background-color: #ffebee;
        color: #f44336;
    }

    .client-info p {
        font-size: 14px;
        color: #555;
        margin-bottom: 3px;
    }

    .client-info p i {
        width: 15px;
        margin-right: 5px;
        color: #999;
    }

    .special-instructions {
        margin: 15px 0 10px;
        padding-left: 20px;
        border-left: 3px solid #ddd;
    }

    .special-instructions p:first-child {
        font-weight: 500;
        color: #333;
        margin-bottom: 3px;
    }

    .special-instructions p:last-child {
        font-size: 14px;
        color: #777;
        font-style: italic;
    }

    .update-status {
        display: flex;
        align-items: center;
        margin-top: 15px;
    }

    .update-status span {
        font-size: 14px;
        font-weight: 500;
        margin-right: 10px;
    }

    .update-status select {
        padding: 5px 10px;
        border: 1px solid #ccc;
        border-radius: 3px;
        font-size: 14px;
    }

    .time-slot {
        font-size: 14px;
        color: #555;
        display: block;
        margin-top: 5px;
        font-weight: 500;
    }

    .time-slot i {
        margin-right: 5px;
        color: #999;
    }

    .price {
        font-size: 18px;
        font-weight: 700;
        color: #333;
        margin-top: 10px;
    }

    /* --- PORTFOLIO View Styles --- */
    .upload-btn {
        float: right;
        background-color: #4CAF50;
        color: white;
        border: none;
        padding: 10px 20px;
        border-radius: 4px;
        font-size: 14px;
        cursor: pointer;
        font-weight: 500;
        transition: background-color 0.2s;
    }

    .upload-btn:hover {
        background-color: #43a047;
    }

    .upload-btn i {
        margin-right: 8px;
    }

    .tips-box {
        clear: both;
        background-color: #f7f7f7;
        border: 1px solid #eee;
        padding: 20px;
        margin: 20px 0;
        border-radius: 6px;
    }

    .tips-box h3 {
        font-size: 16px;
        font-weight: 600;
        margin-bottom: 10px;
        color: #333;
    }

    .tips-box ul {
        list-style: disc;
        margin-left: 20px;
        font-size: 14px;
        color: #555;
    }

    .tips-box ul li {
        margin-bottom: 5px;
    }

    .content-panel h3 {
        font-size: 16px;
        font-weight: 600;
        margin-top: 30px;
        margin-bottom: 15px;
    }

    .photo-grid {
        display: flex;
        gap: 20px;
        flex-wrap: wrap;
    }

    .photo-card {
        flex: 1 1 300px;
        max-width: 350px;
        background-color: #fff;
        border: 1px solid #ddd;
        border-radius: 6px;
        overflow: hidden;
        box-shadow: 0 2px 5px rgba(0, 0, 0, 0.05);
    }

    .photo-card img {
        width: 100%;
        height: 200px;
        object-fit: cover;
        display: block;
        background-color: #ddd;
    }

    .photo-details {
        padding: 12px;
    }

    .photo-details p {
        font-size: 14px;
        font-weight: 500;
        color: #333;
        margin-bottom: 3px;
    }

    .photo-details small {
        font-size: 12px;
        color: #777;
        display: block;
    }
  `],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App {
  // Signal to track the currently active view ('bookings' or 'portfolio')
  activeView = signal<'bookings' | 'portfolio'>('bookings');

  /**
   * Switches the active view by updating the signal.
   * Angular's template (@if and [class] bindings) automatically reacts to this change.
   * @param view The view to switch to.
   */
  switchView(view: 'bookings' | 'portfolio'): void {
    this.activeView.set(view);
  }
}
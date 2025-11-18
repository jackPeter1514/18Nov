import { Component, signal, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';

// Component for the multi-view dashboard
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  template: `
    <!-- Load Font Awesome Icons -->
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
                  <!-- Navigation items use [class.active-link] to manage state based on the signal -->
                  <li class="nav-item" [class.active-link]="activeView() === 'dashboard'">
                    <a (click)="switchView('dashboard')"><i class="fas fa-home"></i> Dashboard</a>
                  </li>
                  
                  <li class="nav-item" [class.active-link]="activeView() === 'profile'">
                      <a (click)="switchView('profile')">
                          <i class="fas fa-user-circle"></i> Profile
                      </a>
                  </li>
                  
                  <li class="nav-item" [class.active-link]="activeView() === 'services'">
                    <a (click)="switchView('services')"><i class="fas fa-wrench"></i> Manage Services</a>
                  </li>

                  <li class="nav-item" [class.active-link]="activeView() === 'portfolio'">
                      <a (click)="switchView('portfolio')">
                          <i class="fas fa-images"></i> Portfolio <span class="count">3</span>
                      </a>
                  </li>

                  <li class="nav-item" [class.active-link]="activeView() === 'bookings'">
                      <a (click)="switchView('bookings')">
                          <i class="fas fa-book-open"></i> My Bookings <span class="count">5</span>
                      </a>
                  </li>
                  
                  <li class="nav-item" [class.active-link]="activeView() === 'earnings'">
                    <a (click)="switchView('earnings')"><i class="fas fa-dollar-sign"></i> Earnings</a>
                  </li>
                  <li class="nav-item" [class.active-link]="activeView() === 'reviews'">
                    <a (click)="switchView('reviews')"><i class="fas fa-star"></i> Reviews</a>
                  </li>
                  <li class="nav-item" [class.active-link]="activeView() === 'notifications'">
                    <a (click)="switchView('notifications')"><i class="fas fa-bell"></i> Notifications <span class="count">5</span></a>
                  </li>
                  <li class="nav-item" [class.active-link]="activeView() === 'support'">
                    <a (click)="switchView('support')"><i class="fas fa-life-ring"></i> Support</a>
                  </li>
              </ul>
          </nav>

          <!-- Content Panels - Visibility controlled by @if matching activeView() -->
          
          <!-- 1. PROFILE VIEW -->
          @if (activeView() === 'profile') {
            <div class="content-panel">
                <div class="profile-container">
                    <div class="section-header">
                        <div>
                            <h2>My Profile</h2>
                            <p class="subtitle">Update your personal information and service areas</p>
                        </div>
                        <div class="profile-actions">
                            <button class="save-btn"><i class="fas fa-save"></i> Save Changes</button>
                        </div>
                    </div>

                    <!-- Profile Picture Section -->
                    <div class="card-section">
                        <h3>Profile Picture</h3>
                        <p class="subtitle">Upload a professional photo to help customers recognize you</p>
                        <div class="profile-pic-area">
                            <div class="profile-avatar">JD</div>
                            <div class="upload-info">
                                <button class="upload-photo-btn"><i class="fas fa-upload"></i> Upload Photo</button>
                                <p><small>JPG, PNG or GIF. Max size 2MB. Recommended: 400x400px</small></p>
                            </div>
                        </div>
                    </div>

                    <!-- Personal Information Section -->
                    <div class="card-section">
                        <h3>Personal Information</h3>
                        <p class="subtitle">Your basic details visible to customers</p>
                        <form>
                            <div class="form-group">
                                <div class="form-field">
                                    <label for="full_name">Full Name *</label>
                                    <input type="text" id="full_name" value="John Doe">
                                </div>
                                <div class="form-field">
                                    <label for="phone_number">Phone Number *</label>
                                    <input type="text" id="phone_number" value="+91 98765 43210">
                                </div>
                            </div>

                            <div class="form-group">
                                <div class="form-field">
                                    <label for="email_address">Email Address *</label>
                                    <input type="email" id="email_address" value="john@example.com">
                                    <p class="hint">Email cannot be changed. Contact support if you need to update it.</p>
                                </div>
                            </div>

                            <div class="form-group bio-info">
                                <div class="form-field">
                                    <label for="bio">Bio / About You</label>
                                    <textarea id="bio" placeholder="Tell customers about your experience, skills, and what makes you stand out..."></textarea>
                                    <small>0/500 characters</small>
                                </div>
                            </div>
                        </form>
                    </div>

                    <!-- Address Information Section -->
                    <div class="card-section">
                        <h3>Address Information</h3>
                        <p class="subtitle">Your primary business address</p>
                        <form>
                            <div class="form-group">
                                <div class="form-field">
                                    <label for="street_address">Street Address</label>
                                    <input type="text" id="street_address" placeholder="Building name, street name">
                                </div>
                            </div>

                            <div class="form-group">
                                <div class="form-field">
                                    <label for="city">City *</label>
                                    <input type="text" id="city" placeholder="City">
                                </div>
                                <div class="form-field">
                                    <label for="state">State *</label>
                                    <input type="text" id="state" placeholder="State">
                                </div>
                                <div class="form-field">
                                    <label for="pincode">Pincode *</label>
                                    <input type="text" id="pincode" placeholder="400001">
                                </div>
                            </div>
                        </form>
                    </div>

                    <!-- Service Areas Section -->
                    <div class="card-section">
                        <h3>Service Areas</h3>
                        <p class="subtitle">Add postal codes or areas where you provide services</p>
                        <div class="service-input-group">
                            <input type="text" placeholder="Enter postal code or area name (e.g., 400001 or Andheri West)">
                            <button class="add-area-btn"><i class="fas fa-map-marker-alt"></i> Add Area</button>
                        </div>
                        <div class="no-areas">
                            <i class="fas fa-map-pin"></i>
                            No service areas added yet
                            <small>Add areas where you can provide your services</small>
                        </div>
                    </div>
                </div>
            </div>
          }

          <!-- 2. MY BOOKINGS VIEW -->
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

          <!-- 3. PORTFOLIO VIEW -->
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
                        <img src="https://placehold.co/400x200/cccccc/ffffff?text=Deep+Clean" alt="Bathroom Deep Cleaning">
                        <div class="photo-details">
                            <p>Bathroom deep cleaning - Before and After</p>
                            <small>Uploaded: 10/01/2025</small>
                        </div>
                    </div>
                    <div class="photo-card">
                        <img src="https://placehold.co/400x200/cccccc/ffffff?text=Renovation" alt="Kitchen Renovation">
                        <div class="photo-details">
                            <p>Kitchen renovation completed</p>
                            <small>Uploaded: 14/01/2025</small>
                        </div>
                    </div>
                    <div class="photo-card">
                        <img src="https://placehold.co/400x200/cccccc/ffffff?text=Painting" alt="Living Room Interior Painting">
                        <div class="photo-details">
                            <p>Living room interior painting</p>
                            <small>Uploaded: 12/01/2025</small>
                        </div>
                    </div>
                </div>
            </div>
          }

          <!-- Dummy Panels for unused links -->
          @if (activeView() === 'dashboard') {
            <div class="content-panel"><h2>Dashboard</h2><p>Dashboard content coming soon.</p></div>
          }
          @if (activeView() === 'services') {
            <div class="content-panel"><h2>Manage Services</h2><p>Manage Services content coming soon.</p></div>
          }
          @if (activeView() === 'earnings') {
            <div class="content-panel"><h2>Earnings</h2><p>Earnings content coming soon.</p></div>
          }
          @if (activeView() === 'reviews') {
            <div class="content-panel"><h2>Reviews</h2><p>Reviews content coming soon.</p></div>
          }
          @if (activeView() === 'notifications') {
            <div class="content-panel"><h2>Notifications</h2><p>Notifications content coming soon.</p></div>
          }
          @if (activeView() === 'support') {
            <div class="content-panel"><h2>Support</h2><p>Support content coming soon.</p></div>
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
        grid-template-rows: 60px 1fr;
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
        color: #4CAF50;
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

    .nav-item:hover a {
        background-color: #f0f0f0;
    }

    /* Dynamic Active Link State */
    .nav-item.active-link a {
        background-color: #e6f7e6;
        color: #4CAF50;
        border-left: 3px solid #4CAF50;
        padding-left: 22px;
    }
    
    .nav-item.active-link a:hover {
        background-color: #e6f7e6; /* Lock background color when active */
    }

    .nav-item .count {
        background-color: #F44336;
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

    /* --- Global Form/Card Styles (Profile) --- */
    .card-section {
        background-color: #fff;
        border: 1px solid #eee;
        border-radius: 6px;
        padding: 25px;
        margin-bottom: 20px;
        box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05);
    }

    .section-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 20px;
    }
    
    .section-header h3 {
        font-size: 18px;
        font-weight: 600;
        color: #333;
    }

    .section-header .subtitle {
        font-size: 14px;
        color: #777;
        margin-top: 5px;
        margin-bottom: 0;
    }

    /* Profile Actions */
    .profile-actions {
        /* No float needed in Angular component, relying on flex/grid parent if needed */
        margin-top: -5px; 
    }

    .save-btn, .cancel-btn {
        background-color: #333;
        color: white;
        border: none;
        padding: 8px 15px;
        border-radius: 4px;
        font-size: 14px;
        cursor: pointer;
        font-weight: 500;
        transition: background-color 0.2s;
        margin-left: 10px;
    }

    /* Profile Picture Section */
    .profile-pic-area {
        display: flex;
        align-items: center;
        gap: 20px;
    }

    .profile-avatar {
        width: 80px;
        height: 80px;
        background-color: #ddd;
        border-radius: 50%;
        display: flex;
        justify-content: center;
        align-items: center;
        font-size: 30px;
        font-weight: 500;
        color: #555;
        flex-shrink: 0;
    }

    .upload-info p {
        font-size: 14px;
        color: #555;
        margin-bottom: 5px;
    }

    .upload-photo-btn {
        background-color: #f0f0f0;
        color: #333;
        border: 1px solid #ccc;
        padding: 8px 15px;
        border-radius: 4px;
        font-size: 13px;
        cursor: pointer;
    }
    .upload-photo-btn i { margin-right: 5px; }

    /* Form Layout */
    .form-group {
        margin-bottom: 15px;
        display: flex;
        gap: 20px;
    }

    .form-field {
        flex: 1;
        display: flex;
        flex-direction: column;
    }

    .form-field label {
        font-size: 14px;
        font-weight: 500;
        color: #333;
        margin-bottom: 5px;
    }

    input[type="text"], input[type="email"], textarea {
        width: 100%;
        padding: 10px;
        border: 1px solid #ddd;
        border-radius: 4px;
        font-size: 14px;
        color: #333;
        background-color: #f9f9f9;
    }
    
    textarea {
        resize: none;
        height: 80px;
    }

    /* Service Areas */
    .service-input-group {
        position: relative;
        display: flex;
        align-items: center;
    }
    
    .service-input-group input {
        padding-right: 80px;
    }
    
    .add-area-btn {
        position: absolute;
        right: 0;
        background: none;
        border: none;
        color: #4CAF50;
        font-size: 14px;
        font-weight: 500;
        padding: 10px 15px;
        cursor: pointer;
    }

    .no-areas {
        text-align: center;
        padding: 50px 0;
        color: #999;
        font-size: 14px;
    }

    .no-areas i {
        font-size: 24px;
        display: block;
        margin-bottom: 10px;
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

    .time-filter {
        position: relative;
        background-color: #fff;
        border: 1px solid #ddd;
        border-radius: 4px;
        min-width: 120px;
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

    .status.pending { background-color: #fff9c4; color: #fbc02d; }
    .status.confirmed { background-color: #e0f7fa; color: #00bcd4; }
    .status.completed { background-color: #e8f5e9; color: #4caf50; }
    .status.cancelled { background-color: #ffebee; color: #f44336; }

    .client-info p {
        font-size: 14px;
        color: #555;
        margin-bottom: 3px;
    }

    .special-instructions {
        margin: 15px 0 10px;
        padding-left: 20px;
        border-left: 3px solid #ddd;
    }

    .update-status {
        display: flex;
        align-items: center;
        margin-top: 15px;
    }

    .time-slot {
        font-size: 14px;
        color: #555;
        display: block;
        margin-top: 5px;
        font-weight: 500;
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
    }

    .tips-box {
        clear: both;
        background-color: #f7f7f7;
        border: 1px solid #eee;
        padding: 20px;
        margin: 20px 0;
        border-radius: 6px;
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

    /* Responsive adjustments for mobile view */
    @media (max-width: 768px) {
        .main-content {
            flex-direction: column;
        }
        .sidebar {
            width: 100%;
            height: auto;
            padding-top: 0;
        }
        .sidebar ul {
            display: flex;
            flex-wrap: wrap;
            justify-content: space-around;
            border-bottom: 1px solid #eee;
        }
        .nav-item {
            flex: 1 1 auto;
            text-align: center;
        }
        .nav-item a {
            padding: 10px 15px;
            justify-content: center;
        }
        .nav-item a i, .nav-item .count {
            display: none;
        }
        .nav-item.active-link a {
            border-bottom: 3px solid #4CAF50;
            border-left: none;
            padding: 10px 15px;
            background-color: #fff;
        }
        .content-panel {
            padding: 15px;
        }
        .booking-controls {
            flex-direction: column;
        }
        .form-group {
            flex-direction: column;
            gap: 0;
        }
        .photo-grid {
            flex-direction: column;
        }
        .photo-card {
            max-width: 100%;
        }
        .profile-actions {
            float: none;
            display: flex;
            flex-direction: column;
            gap: 10px;
            margin-top: 15px;
        }
        .save-btn, .cancel-btn {
            width: 100%;
            margin-left: 0;
        }
    }
  `],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App {
  type View = 'profile' | 'bookings' | 'portfolio' | 'dashboard' | 'services' | 'earnings' | 'reviews' | 'notifications' | 'support';
  
  // State initialization: Starts on the 'profile' view.
  activeView = signal<View>('profile');

  /**
   * Switches the active view by updating the signal.
   * @param view The view to switch to.
   */
  switchView(view: View): void {
    this.activeView.set(view);
  }
}
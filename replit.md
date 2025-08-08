# Portfolio Website

## Overview

This is a personal portfolio website for Nirbhay Prajapati, an aspiring AI Engineer specializing in autonomous agents and intelligent systems. The website showcases his projects, skills, and professional background to potential employers at tech startups. Built as a single-page application with a modern, minimal design aesthetic featuring smooth scrolling navigation and responsive layout.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Single Page Application (SPA)**: Uses a single HTML template with smooth scrolling navigation between sections (Hero, About, Projects, Contact)
- **Responsive Design**: Mobile-first approach with CSS Grid/Flexbox for adaptive layouts across devices
- **Component Structure**: Modular CSS with organized sections for navigation, hero, and content areas
- **Interactive Elements**: JavaScript-powered mobile navigation toggle and smooth scrolling functionality

### Backend Architecture
- **Flask Web Framework**: Lightweight Python web server serving static content
- **Template Engine**: Jinja2 templating for HTML rendering with Flask's built-in template system
- **Static File Serving**: CSS, JavaScript, and asset files served through Flask's static file handling
- **Development Configuration**: Debug mode enabled with environment-based secret key management

### Styling and Assets
- **CSS Architecture**: Single stylesheet with modern CSS features (CSS Grid, Flexbox, custom properties)
- **Typography**: Google Fonts (Inter) for clean, professional appearance
- **Icon System**: Feather Icons for consistent iconography
- **Color Scheme**: Dark theme with high contrast for accessibility
- **Animations**: CSS transitions and smooth scrolling for enhanced user experience

### File Structure
- **Application Entry**: Dual entry points (app.py and main.py) for flexible deployment
- **Template Organization**: HTML templates in dedicated templates/ directory
- **Static Assets**: Organized in static/ directory with separate css/ and js/ subdirectories
- **Configuration**: Environment-based settings for development and production modes

## External Dependencies

### Frontend Libraries
- **Google Fonts API**: Inter font family for typography
- **Feather Icons**: SVG icon library loaded via CDN
- **Modern Browser APIs**: CSS Grid, Flexbox, and ES6+ JavaScript features

### Backend Framework
- **Flask**: Python web framework for serving the application
- **Jinja2**: Template engine (included with Flask)

### Development Tools
- **Python Standard Library**: OS and logging modules for configuration and debugging
- **Environment Variables**: For configuration management (SESSION_SECRET)

### Hosting Considerations
- **Static File Serving**: Configured for standard web server deployment
- **Port Configuration**: Flexible port binding (default 5000) for various hosting platforms
- **Debug Mode**: Toggle-able for development vs production environments
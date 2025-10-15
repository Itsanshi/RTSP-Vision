# RTSP Vision User Guide

## Overview

RTSP Vision is a web application that allows you to stream RTSP video feeds and overlay custom content such as text, logos, and images. This guide will help you understand how to use all the features effectively.

---

## Getting Started

### Accessing the Application
1. Open your web browser
2. Navigate to `http://localhost:3000` (or your deployed URL)
3. You'll see the main interface with the video player and controls

### Main Interface Components
- **Video Player**: Displays the RTSP stream with overlays
- **Stream Settings**: Configure RTSP URL and playback options
- **Overlay Manager**: Create and manage overlay content

---

## Stream Configuration

### Setting Up Your RTSP Stream

1. **Navigate to Stream Settings**
   - Click on the "Stream Settings" section in the controls panel

2. **Enter RTSP URL**
   - Input your RTSP camera URL in the format: `rtsp://username:password@camera-ip:port/stream`
   - Example: `rtsp://admin:password@192.168.1.100:554/stream1`

3. **Test Stream Connection**
   - Click "Test Stream" to validate the URL
   - Green message indicates success, red indicates issues

4. **Configure Playback Settings**
   - **Video Quality**: Choose between Low (480p), Medium (720p), or High (1080p)
   - **Default Volume**: Set the initial volume level (0-100%)
   - **Auto-play**: Enable to automatically start playback when URL is set

5. **Save Settings**
   - Click "Save Settings" to store your configuration

### Sample RTSP URLs for Testing

The application provides sample URLs for testing:
- **Sample 1**: Public test stream from Wowza
- **Sample 2**: Pattern test stream
- **Sample 3**: Sample HTTP video file

*Note: These are for testing purposes and may not always be available.*

### RTSP URL Formats

Common RTSP URL patterns:
- Generic: `rtsp://[username:password@]host[:port]/path`
- IP Cameras: `rtsp://admin:password@192.168.1.100:554/stream1`
- Public streams: `rtsp://stream-server.com:554/live/stream`

---

## Video Playback

### Basic Controls
- **Play/Pause**: Start or stop video playback
- **Volume Control**: Adjust audio level with the slider
- **Stream Status**: View current playback status (Playing/Stopped)

### Playback Features
- **Real-time Streaming**: Low-latency video display
- **Responsive Design**: Adapts to different screen sizes
- **Error Handling**: Clear error messages for connection issues

### Troubleshooting Playback Issues

**Stream Won't Load:**
- Verify RTSP URL is correct and accessible
- Check network connectivity to the camera/server
- Ensure camera supports the selected quality setting

**Poor Video Quality:**
- Try a lower quality setting
- Check network bandwidth
- Verify camera's stream resolution capabilities

**No Audio:**
- Adjust volume slider
- Check if camera/stream includes audio
- Verify browser audio permissions

---

## Overlay Management

### Creating Overlays

1. **Access Overlay Manager**
   - Navigate to the "Overlays" tab in the controls panel
   - Click "Create New" to add an overlay

2. **Basic Information**
   - **Name**: Give your overlay a descriptive name
   - **Type**: Choose from Text, Logo, or Image
   - **Content**: 
     - For Text: Enter the text to display
     - For Logo/Image: Provide the image URL

3. **Positioning**
   - **X Position**: Horizontal position (0-100% from left)
   - **Y Position**: Vertical position (0-100% from top)
   - **Width**: Overlay width in pixels
   - **Height**: Overlay height in pixels

4. **Text Styling** (for text overlays)
   - **Color**: Text color using color picker
   - **Font Size**: Size in pixels (8-72)
   - **Font Family**: Choose from available fonts
   - **Opacity**: Transparency level (0-100%)

5. **Save Overlay**
   - Click "Create Overlay" to add to your stream

### Managing Existing Overlays

#### Overlay List View
- View all created overlays with their details
- See overlay type, position, and size information
- Quick preview of overlay content

#### Overlay Actions
- **👁️ Visibility Toggle**: Show/hide overlay on stream
- **✏️ Edit**: Modify overlay properties
- **🗑️ Delete**: Remove overlay permanently

#### Editing Overlays
1. Click the edit button (✏️) on any overlay
2. Modify any properties as needed
3. Click "Update Overlay" to save changes

### Overlay Types

#### Text Overlays
- **Use Cases**: Stream titles, timestamps, event information, credits
- **Styling Options**: Color, font size, font family, opacity
- **Best Practices**: 
  - Use contrasting colors for visibility
  - Keep text concise and readable
  - Consider background colors for better contrast

#### Logo Overlays
- **Use Cases**: Company branding, sponsor logos, watermarks
- **Requirements**: Image URL (PNG, JPG, GIF, SVG)
- **Best Practices**:
  - Use transparent PNG files for best results
  - Optimize image size for web delivery
  - Place in corners to avoid blocking main content

#### Image Overlays
- **Use Cases**: Graphics, banners, decorative elements
- **Requirements**: Image URL accessible via HTTP/HTTPS
- **Best Practices**:
  - Ensure images are web-optimized
  - Consider loading times for large images
  - Use appropriate dimensions

### Positioning Guidelines

#### Coordinate System
- **X=0, Y=0**: Top-left corner
- **X=50, Y=50**: Center of screen
- **X=100, Y=100**: Bottom-right corner (may cause overflow)

#### Common Positions
- **Top-left**: X=5, Y=5
- **Top-right**: X=85, Y=5
- **Bottom-left**: X=5, Y=90
- **Bottom-right**: X=85, Y=90
- **Center**: X=50, Y=50

#### Size Recommendations
- **Small logos**: 100x50 pixels
- **Text overlays**: 200x40 pixels
- **Large banners**: 400x80 pixels
- **Watermarks**: 80x30 pixels

---

## Advanced Features

### Real-time Overlay Updates
- Changes to overlays appear immediately on the stream
- No need to restart playback for overlay modifications
- Toggle visibility for quick show/hide functionality

### Multiple Overlay Support
- Add unlimited overlays to your stream
- Layer overlays by adjusting positioning
- Mix different overlay types (text, logos, images)

### Responsive Design
- Interface adapts to different screen sizes
- Mobile-friendly controls and layout
- Touch-optimized for tablet devices

---

## Best Practices

### Stream Setup
1. **Test Connection**: Always test RTSP URLs before going live
2. **Quality Settings**: Match quality to your network capabilities
3. **Backup Streams**: Have alternative stream sources ready

### Overlay Design
1. **Visibility**: Ensure overlays don't obstruct important video content
2. **Consistency**: Use consistent styling across all overlays
3. **Performance**: Optimize images for web to reduce loading times
4. **Positioning**: Consider different screen sizes and aspect ratios

### Performance Optimization
1. **Image Optimization**: Compress images while maintaining quality
2. **Minimal Overlays**: Use only necessary overlays to avoid clutter
3. **Network Monitoring**: Monitor stream quality and adjust accordingly

---

## Common Use Cases

### Live Event Broadcasting
- **Stream Title**: Add event name and description
- **Sponsor Logos**: Display sponsor branding
- **Social Media**: Include social media handles
- **Schedule Information**: Show upcoming segments

### Security Monitoring
- **Camera Labels**: Identify different camera locations
- **Timestamps**: Real-time timestamp overlays
- **Alert Messages**: Emergency or status notifications
- **Company Branding**: Security company watermarks

### Educational Content
- **Course Information**: Subject and instructor details
- **Institution Logos**: School or university branding
- **Presenter Names**: Speaker identification
- **Contact Information**: Support or resource links

### Corporate Communications
- **Company Branding**: Corporate logos and colors
- **Meeting Information**: Title, date, and participants
- **Presentation Credits**: Presenter and department info
- **Call-to-Action**: Website or contact information

---

## Keyboard Shortcuts

- **Spacebar**: Play/Pause video
- **↑/↓ Arrow Keys**: Adjust volume
- **Escape**: Exit fullscreen (if implemented)

---

## Troubleshooting

### Overlay Issues

**Overlay Not Appearing:**
- Check if overlay is marked as visible
- Verify positioning values are within valid range
- For images, ensure URL is accessible

**Image Overlay Not Loading:**
- Verify image URL is correct and publicly accessible
- Check image format (PNG, JPG, GIF, SVG supported)
- Ensure no CORS restrictions on image server

**Text Overlay Not Readable:**
- Adjust text color for better contrast
- Increase font size if too small
- Add background color or reduce opacity

**Overlay Positioned Incorrectly:**
- Review X/Y percentage values
- Consider overlay dimensions in positioning
- Test on different screen sizes

### Performance Issues

**Slow Loading:**
- Optimize image sizes and formats
- Reduce number of active overlays
- Check network connection speed

**Playback Stuttering:**
- Lower video quality setting
- Check RTSP stream stability
- Monitor system resource usage

---

## FAQ

**Q: Can I use local images for overlays?**
A: Currently, overlays require publicly accessible image URLs. Consider hosting images on a web server or cloud storage.

**Q: How many overlays can I add?**
A: There's no hard limit, but performance may decrease with many overlays. We recommend keeping it reasonable for optimal performance.

**Q: Can I animate overlays?**
A: Current version supports static overlays. Animation features may be added in future updates.

**Q: Does it work with all RTSP cameras?**
A: Most standard RTSP cameras are supported. Some proprietary formats may require additional configuration.

**Q: Can I save overlay templates?**
A: Overlays are automatically saved and persist between sessions. You can create reusable overlays by copying settings.

---

## Support and Resources

### Getting Help
- Check this user guide for common questions
- Review the [Setup Guide](setup-guide.md) for installation issues
- Consult the [API Documentation](api-documentation.md) for technical details

### Reporting Issues
When reporting problems, include:
- Browser and version
- RTSP stream details (without sensitive information)
- Steps to reproduce the issue
- Error messages or console output

### Feature Requests
We welcome suggestions for new features and improvements. Consider the following when submitting requests:
- Describe the use case and benefits
- Provide examples or mockups if possible
- Consider implementation complexity

---

## Tips and Tricks

### Quick Setup
1. Use sample URLs for initial testing
2. Create a basic text overlay first to verify functionality
3. Test with different browsers for compatibility

### Professional Streaming
1. Create a style guide for consistent overlay appearance
2. Prepare overlay templates for different event types
3. Test overlay visibility across different devices
4. Have backup overlays ready for technical issues

### Creative Uses
1. Combine multiple text overlays for complex information displays
2. Use semi-transparent overlays for subtle branding
3. Position overlays to frame the video content
4. Create seasonal or themed overlay sets

Remember to always test your setup before important live streams!
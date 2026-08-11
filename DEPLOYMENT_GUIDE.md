# 🚀 Deployment Guide - Showcase Site Publishing

Complete guide to deploying the PhishGuard 360 showcase site to production.

## Quick Links

- [Local Development](#local-development)
- [GitHub Pages](#github-pages)
- [Netlify](#netlify)
- [Vercel](#vercel)
- [AWS/Heroku](#awsheroku)
- [Custom Server](#custom-server)
- [Monitoring & Analytics](#monitoring--analytics)

---

## Local Development

### Quick Preview (< 1 minute)

```bash
# Navigate to showcase site
cd showcase-site

# Start server (Python 3)
python -m http.server 8000

# Or with Node.js
npx serve

# Open browser: http://localhost:8000
```

### With Live Reload

```bash
# Install live-server globally
npm install -g live-server

# Run in showcase-site directory
cd showcase-site
live-server --port=8080

# Automatically reloads on file changes
```

---

## GitHub Pages (Free & Easy)

### Option 1: Using gh-pages Branch

```bash
# 1. From repository root
cd showcase-site

# 2. Create gh-pages branch if it doesn't exist
git checkout --orphan gh-pages

# 3. Add all files
git add .

# 4. Commit
git commit -m "Deploy showcase site to GitHub Pages"

# 5. Push to gh-pages branch
git push origin gh-pages

# 6. Return to main branch
git checkout main

# 7. Enable in repository settings:
#    - Settings → Pages
#    - Source: Branch: gh-pages
#    - Folder: / (root)
#    - Click Save

# 8. Site live at:
#    https://USERNAME.github.io/Project-Recon
```

### Option 2: Using GitHub Actions (Automated)

```yaml
# Create .github/workflows/deploy.yml
name: Deploy Showcase Site

on:
  push:
    branches:
      - main
    paths:
      - 'showcase-site/**'

jobs:
  deploy:
    runs-on: ubuntu-latest
    
    steps:
      - uses: actions/checkout@v3
      
      - name: Deploy to GitHub Pages
        uses: peaceiris/actions-gh-pages@v3
        with:
          github_token: ${{ secrets.GITHUB_TOKEN }}
          publish_dir: ./showcase-site
```

Then push to main and it auto-deploys!

### Option 3: Using Git Subtree

```bash
# Build and deploy in one command
git subtree push --prefix showcase-site origin gh-pages
```

---

## Netlify (Recommended)

### Method 1: Connect GitHub (Easiest)

1. Go to https://app.netlify.com/
2. Click "New site from Git"
3. Choose "GitHub"
4. Select `Project-Recon` repository
5. Configure settings:
   - **Build command:** (leave empty - it's static)
   - **Publish directory:** `showcase-site`
   - **Environment variables:** (none needed)
6. Click "Deploy site"
7. Custom domain: Settings → Domain Management → Add Domain

### Method 2: Using Netlify CLI

```bash
# Install Netlify CLI
npm install -g netlify-cli

# Login
netlify login

# Deploy
cd showcase-site
netlify deploy --prod

# Follow prompts:
# - Site name: phishguard-360-showcase
# - Directory to deploy: . (current)
```

### Post-Deployment

```bash
# View site stats
netlify open:admin

# Check deployment logs
netlify builds:list

# Preview latest build
netlify open:site
```

---

## Vercel (High Performance)

### Method 1: Web Dashboard

1. Go to https://vercel.com/
2. Click "Add New..." → "Project"
3. Select GitHub repository
4. Configure:
   - **Project name:** project-recon
   - **Framework preset:** Other
   - **Root directory:** showcase-site
   - **Build command:** (leave empty)
5. Click "Deploy"
6. Auto-scales with traffic

### Method 2: CLI Deployment

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
cd showcase-site
vercel --prod

# Configure when prompted:
# - Which scope? (your account)
# - Project name? project-recon
# - Directory? (just press enter)
# - Settings? (default)

# Get live URL
vercel --prod
```

### Features

- ✓ Automatic global CDN
- ✓ Instant deployments
- ✓ Preview deployments on PR
- ✓ Automatic HTTPS
- ✓ Performance analytics

---

## AWS / Heroku

### AWS S3 + CloudFront

```bash
# 1. Create S3 bucket
aws s3 mb s3://phishguard-360-showcase --region us-east-1

# 2. Upload files
aws s3 sync showcase-site/ s3://phishguard-360-showcase/ --delete

# 3. Enable static website hosting
aws s3api put-bucket-website \
  --bucket phishguard-360-showcase \
  --website-configuration file://website-config.json

# 4. Create CloudFront distribution in AWS console
#    - Origin: S3 bucket
#    - Default root object: index.html
#    - Enable compression

# Site available at CloudFront URL!
```

### Heroku (Legacy)

```bash
# Create Procfile (Heroku needs this)
echo "web: python -m http.server \$PORT" > Procfile

# Create Heroku app
heroku create phishguard-360-showcase

# Deploy
git push heroku main

# Open
heroku open
```

---

## Custom Server

### Nginx Configuration

```nginx
# /etc/nginx/sites-available/phishguard-360
server {
    listen 80;
    server_name phishguard360.com www.phishguard360.com;
    
    # Redirect HTTP to HTTPS
    return 301 https://$server_name$request_uri;
}

server {
    listen 443 ssl http2;
    server_name phishguard360.com www.phishguard360.com;
    
    # SSL certificates (use Let's Encrypt)
    ssl_certificate /etc/letsencrypt/live/phishguard360.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/phishguard360.com/privkey.pem;
    
    # Security headers
    add_header Strict-Transport-Security "max-age=31536000; includeSubDomains" always;
    add_header X-Content-Type-Options "nosniff" always;
    add_header X-Frame-Options "DENY" always;
    add_header X-XSS-Protection "1; mode=block" always;
    add_header Referrer-Policy "strict-origin-when-cross-origin" always;
    
    # Root directory
    root /var/www/phishguard-360;
    index index.html;
    
    # Gzip compression
    gzip on;
    gzip_types text/plain text/css text/javascript application/json application/javascript;
    gzip_min_length 1000;
    
    # Cache static files
    location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg|woff|woff2)$ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }
    
    # Single page app routing
    location / {
        try_files $uri $uri/ /index.html;
    }
    
    # SSL stapling
    ssl_stapling on;
    ssl_stapling_verify on;
}
```

### Setup Steps

```bash
# 1. Upload files via SCP
scp -r showcase-site/* user@server:/var/www/phishguard-360/

# 2. Set permissions
sudo chown -R www-data:www-data /var/www/phishguard-360/

# 3. Enable nginx config
sudo ln -s /etc/nginx/sites-available/phishguard-360 /etc/nginx/sites-enabled/

# 4. Test configuration
sudo nginx -t

# 5. Restart nginx
sudo systemctl restart nginx

# 6. Setup SSL with Let's Encrypt
sudo certbot certonly --nginx -d phishguard360.com -d www.phishguard360.com

# 7. Verify
curl https://phishguard360.com
```

### Apache Configuration

```apache
# /etc/apache2/sites-available/phishguard-360.conf
<VirtualHost *:80>
    ServerName phishguard360.com
    ServerAlias www.phishguard360.com
    Redirect / https://phishguard360.com/
</VirtualHost>

<VirtualHost *:443>
    ServerName phishguard360.com
    ServerAlias www.phishguard360.com
    
    DocumentRoot /var/www/phishguard-360
    
    SSLEngine on
    SSLCertificateFile /etc/letsencrypt/live/phishguard360.com/fullchain.pem
    SSLCertificateKeyFile /etc/letsencrypt/live/phishguard360.com/privkey.pem
    
    # Security headers
    Header always set Strict-Transport-Security "max-age=31536000; includeSubDomains"
    Header always set X-Content-Type-Options "nosniff"
    Header always set X-Frame-Options "DENY"
    
    # Enable gzip
    <IfModule mod_deflate.c>
        AddOutputFilterByType DEFLATE text/html text/plain text/css text/javascript application/javascript
    </IfModule>
    
    # SPA routing
    <IfModule mod_rewrite.c>
        RewriteEngine On
        RewriteBase /
        RewriteRule ^index\.html$ - [L]
        RewriteCond %{REQUEST_FILENAME} !-f
        RewriteCond %{REQUEST_FILENAME} !-d
        RewriteRule . /index.html [L]
    </IfModule>
    
    <Directory /var/www/phishguard-360>
        AllowOverride All
        Require all granted
    </Directory>
</VirtualHost>
```

---

## Docker Deployment

### Self-Hosted with Docker

```bash
# Create Dockerfile
cat > Dockerfile << 'EOF'
FROM nginx:alpine
COPY showcase-site/ /usr/share/nginx/html/
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
EOF

# Create nginx.conf
cat > nginx.conf << 'EOF'
server {
    listen 80;
    root /usr/share/nginx/html;
    index index.html;
    
    gzip on;
    gzip_types text/plain text/css text/javascript application/json application/javascript;
    
    location / {
        try_files $uri $uri/ /index.html;
    }
}
EOF

# Build image
docker build -t phishguard-360:latest .

# Run container
docker run -d -p 8080:80 --name phishguard-showcase phishguard-360:latest

# Verify
curl http://localhost:8080

# Stop
docker stop phishguard-showcase
```

### Docker Compose (with Backend)

```yaml
version: '3.8'

services:
  showcase:
    image: nginx:alpine
    ports:
      - "80:80"
      - "443:443"
    volumes:
      - ./showcase-site:/usr/share/nginx/html
      - ./nginx.conf:/etc/nginx/conf.d/default.conf
      - ./ssl:/etc/nginx/ssl
    depends_on:
      - backend

  backend:
    build: ./flask-backend
    ports:
      - "5001:5001"
    environment:
      FLASK_ENV: production
      GOOGLE_API_KEY: ${GOOGLE_API_KEY}
    volumes:
      - ./data:/app/data
```

---

## SSL/TLS Setup

### Let's Encrypt (Free)

```bash
# Install Certbot
sudo apt-get install certbot python3-certbot-nginx

# Get certificate
sudo certbot certonly --nginx -d phishguard360.com

# Auto-renewal
sudo systemctl enable certbot.timer
sudo systemctl start certbot.timer

# Verify
certbot renew --dry-run
```

### Self-Signed Certificate (Testing)

```bash
# Generate
openssl req -x509 -newkey rsa:4096 -keyout key.pem -out cert.pem -days 365

# Use in Nginx:
ssl_certificate /etc/nginx/ssl/cert.pem;
ssl_certificate_key /etc/nginx/ssl/key.pem;
```

---

## Performance Optimization

### Enable Compression

**Nginx:**
```nginx
gzip on;
gzip_vary on;
gzip_types text/css text/javascript application/javascript text/xml;
gzip_min_length 1000;
gzip_comp_level 6;
```

**Apache:**
```apache
<IfModule mod_deflate.c>
    AddOutputFilterByType DEFLATE text/html text/plain text/css text/javascript application/javascript
    DeflateCompressionLevel 6
</IfModule>
```

### Cache Static Files

**Nginx:**
```nginx
location ~* \.(jpg|jpeg|png|gif|ico|css|js)$ {
    expires 365d;
    add_header Cache-Control "public, immutable";
}
```

**Apache:**
```apache
<FilesMatch "\.(jpg|jpeg|png|gif|ico|css|js)$">
    Header set Cache-Control "max-age=31536000, public"
</FilesMatch>
```

### Use CDN

```bash
# Cloudflare:
# 1. Add nameservers pointing to Cloudflare
# 2. Enable caching rules
# 3. Enable automatic minification
# 4. Set cache level to "Cache Everything"

# AWS CloudFront:
# 1. Create distribution
# 2. Set S3 bucket as origin
# 3. Enable compression
# 4. Set cache TTL to 31536000 (1 year)
```

---

## Monitoring & Analytics

### Google Analytics

```html
<!-- Add before </head> -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_ID');
</script>
```

### Sentry Error Tracking

```html
<!-- Add before </head> -->
<script src="https://browser.sentry-cdn.com/7.xx.x/bundle.min.js"></script>
<script>
  Sentry.init({dsn: 'YOUR_SENTRY_DSN'});
</script>
```

### Uptime Monitoring

```bash
# Use Uptime Robot, Datadog, or New Relic
# Monitor: https://your-domain.com
# Alert on: 
#   - Status code != 200
#   - Response time > 2s
#   - SSL certificate expiring
```

### Custom Analytics

```javascript
// Track page views
fetch('/api/analytics/pageview', {
    method: 'POST',
    body: JSON.stringify({
        page: window.location.pathname,
        timestamp: new Date().toISOString()
    })
});

// Track demo usage
document.querySelector('#demoButton').addEventListener('click', () => {
    fetch('/api/analytics/demo', {
        method: 'POST',
        body: JSON.stringify({
            action: 'demo_started',
            timestamp: new Date().toISOString()
        })
    });
});
```

---

## Backup & Disaster Recovery

### Regular Backups

```bash
# Backup to Git
git add showcase-site/
git commit -m "Backup: $(date)"
git push origin main

# Backup to S3
aws s3 sync showcase-site/ s3://backup-phishguard-360/

# Backup to external drive
cp -r showcase-site/ /mnt/backup/phishguard-360-$(date +%Y-%m-%d)
```

### Restore from Backup

```bash
# From Git
git checkout HEAD -- showcase-site/

# From S3
aws s3 sync s3://backup-phishguard-360/ showcase-site/

# From external drive
cp -r /mnt/backup/phishguard-360-YYYY-MM-DD/* showcase-site/
```

---

## Maintenance Checklist

Before deployment:
- [ ] Test locally (all browsers)
- [ ] Verify all links work
- [ ] Test demo functionality
- [ ] Check responsive design (mobile)
- [ ] Validate HTML/CSS
- [ ] Minify assets if needed
- [ ] Setup SSL certificate
- [ ] Configure DNS
- [ ] Setup monitoring
- [ ] Setup analytics
- [ ] Configure backups

After deployment:
- [ ] Verify site loads correctly
- [ ] Test on all browsers
- [ ] Check mobile responsiveness
- [ ] Verify SSL working
- [ ] Test all links
- [ ] Check analytics tracking
- [ ] Monitor error logs
- [ ] Test CDN/caching
- [ ] Verify backups working

---

## Troubleshooting

### 404 Errors

**Problem:** Clicking links returns 404

**Solution:** Configure server to redirect all routes to index.html

**Nginx:**
```nginx
location / {
    try_files $uri $uri/ /index.html;
}
```

**Apache:**
```apache
RewriteRule . /index.html [L]
```

### CORS Errors

**Problem:** Demo can't reach backend API

**Solution:** Add CORS headers or use proxy

**Nginx:**
```nginx
location /api/ {
    proxy_pass http://localhost:5001;
    add_header 'Access-Control-Allow-Origin' '*';
}
```

### Cache Issues

**Problem:** Old content showing after update

**Solution:** 
```bash
# Clear cache headers:
# - Nginx: nginx -s reload
# - Apache: systemctl restart apache2
# - CDN: Purge cache manually
# - Browser: Ctrl+Shift+Delete
```

---

## Post-Deployment Workflow

```bash
# 1. Make changes locally
# ... edit files ...

# 2. Test locally
python -m http.server 8000

# 3. Commit changes
git add -A
git commit -m "Update showcase site: ..."

# 4. Push to main (auto-deploys if using CI/CD)
git push origin main

# 5. Verify deployment
curl https://your-domain.com

# 6. Check analytics
# Visit Google Analytics / monitoring dashboard

# 7. Backup if needed
git tag -a deployment-$(date +%Y-%m-%d) -m "Production deployment"
git push origin deployment-$(date +%Y-%m-%d)
```

---

## Support & Questions

- 🐙 GitHub: https://github.com/KARANCODES23/Project-Recon
- 📧 Issues: Create issue if deployment fails
- 📚 Docs: See README files for more details

---

**🎉 Your showcase site is now deployed and live! Share the URL with your audience!**

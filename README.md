# SandSnap

SandSnap is a web application for automated sand grain size analysis using computer vision models. It provides an interface for uploading sediment images, detecting scale references, and computing grain size distributions.

## Features

- Image upload and processing
- Automatic scale detection using coin recognition
- Grain size distribution analysis with Sedinet model
- Interactive data visualization and mapping
- RESTful API for model inference

## Architecture

The application consists of three main components:

- **Client**: Next.js web application for user interface and data visualization
- **Server**: FastAPI backend for image processing and API endpoints
- **Models**: Separate services for coin detection (YOLO) and grain analysis (Sedinet)

## Installation

### Prerequisites

- Node.js 18+
- Python 3.8+
- Docker (for model services)

### Client Setup

```bash
cd client
npm install
npm run dev
```

### Server Setup

```bash
cd server
pip install -r requirements.txt
uvicorn main:app --reload
```

### Model Services

Each model runs in its own Docker container. Refer to the respective model directories for setup instructions.

## Usage

1. Start the server and model services
2. Access the client at http://localhost:3000
3. Upload sediment images containing a reference coin
4. View analysis results including grain size distributions and maps

## Technologies

- Frontend: Next.js, React, TypeScript, Tailwind CSS
- Backend: FastAPI, Python
- Models: YOLO (coin detection), Sedinet (grain analysis)
- Visualization: D3.js, Leaflet, Recharts

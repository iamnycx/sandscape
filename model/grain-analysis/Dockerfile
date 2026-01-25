# Use Miniconda as base image
FROM continuumio/miniconda3

# Set work directory
WORKDIR /app

# Copy conda environment file
COPY conda_env/sedinet.yml .

# Create conda environment
RUN conda env create -f sedinet.yml && conda clean -a

# Activate environment
RUN echo "source activate sedinet" > ~/.bashrc
ENV PATH /opt/conda/envs/sedinet/bin:$PATH

# Install FastAPI
RUN conda run -n sedinet pip install fastapi uvicorn

# Copy application code
COPY . .

# Expose port
EXPOSE 6081

# Run the application
CMD ["conda", "run", "-n", "sedinet", "uvicorn", "app:app", "--host", "0.0.0.0", "--port", "6081"]
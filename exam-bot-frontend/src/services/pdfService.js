import api from './api';

const pdfService = {
  async upload(file) {
    const form = new FormData();
    form.append('file', file);
    const { data } = await api.post('/pdfs/upload', form, { headers: { 'Content-Type': 'multipart/form-data' } });
    return data;
  },
  async list() {
    const { data } = await api.get('/pdfs/');
    return data;
  },
  async remove(id) {
    await api.delete(`/pdfs/${id}/`);
  }
};

export default pdfService;




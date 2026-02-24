import api from './api';

const summaryService = {
  async generate(pdf_id) {
    const { data } = await api.post('/summaries/generate', { pdf_id });
    return data;
  },
  async list(page = 1) {
    const { data } = await api.get(`/summaries/?page=${page}`);
    return data;
  }
};

export default summaryService;




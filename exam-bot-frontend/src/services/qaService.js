import api from './api';

const qaService = {
  async ask(pdf_id, question) {
    const { data } = await api.post('/qa/ask', { pdf_id, question });
    return data;
  },
  async history(page = 1) {
    const { data } = await api.get(`/qa/history?page=${page}`);
    return data;
  },
  async feedback(id, is_helpful) {
    const { data } = await api.post(`/qa/${id}/feedback`, { is_helpful });
    return data;
  }
};

export default qaService;




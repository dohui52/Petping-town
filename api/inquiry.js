const { createClient } = require('@supabase/supabase-js');

module.exports = async (req, res) => {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
  const { name, phone, topic, message } = req.body || {};
  if (!name || !phone || !topic) return res.status(400).json({ error: '필수 정보를 입력해주세요.' });

  const supabaseUrl = process.env.SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!supabaseUrl || !serviceKey) return res.status(503).json({ error: '상담 접수 서비스 준비 중입니다.' });

  const supabase = createClient(supabaseUrl, serviceKey);
  const { error } = await supabase.from('inquiries').insert({
    name: String(name).trim(),
    phone: String(phone).trim(),
    topic: String(topic).trim(),
    message: String(message || '').trim()
  });
  if (error) {
    console.error('Supabase inquiry insert failed', { code: error.code, message: error.message, details: error.details });
    return res.status(500).json({ error: '상담 신청을 저장하지 못했습니다.' });
  }
  return res.status(201).json({ ok: true });
};

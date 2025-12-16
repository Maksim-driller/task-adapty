import { useState } from 'react';
import './TestimonialsSlider.css';

const TestimonialsSlider = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const testimonials = [
    {
      quote: '«Переход от RevenueCat к Adapty был довольно простым, и платформа обеспечивает гораздо большую гибкость, чем то, что мы имели раньше. Кроме того, служба поддержки клиентов Adapty превосходна.»',
      name: 'Крис Бек',
      role: 'Основатель и CEO',
      company: 'Blickster',
      image: '👨‍💼'
    },
    {
      quote: '«Adapty помог нам улучшить наш процесс подписки и увеличить доход. Их аналитика и A/B-тестирование дали нам ценные инсайты для оптимизации нашей стратегии монетизации.»',
      name: 'Джем Ортабаш',
      role: 'Руководитель продукта',
      company: 'HubX',
      image: '👨'
    },
    {
      quote: '«Благодаря Adapty мы смогли быстро внедрить подписки в наше приложение и начать тестировать различные варианты пейволлов. Результаты превзошли наши ожидания.»',
      name: 'Ялчин Оздемир',
      role: 'CEO',
      company: 'AppNation',
      image: '🧔'
    },
    {
      quote: '«Интеграция Adapty была невероятно простой, а их конструктор пейволлов позволил нам создавать красивые экраны подписки без разработчиков.»',
      name: 'Кайл Смит',
      role: 'Директор по маркетингу',
      company: 'Smitten',
      image: '👨‍🦰'
    },
    {
      quote: '«Adapty предоставляет все необходимые инструменты для управления подписками в одном месте. Их SDK стабилен, а документация очень подробная.»',
      name: 'Рой Мулиа',
      role: 'Технический директор',
      company: 'SocialKit',
      image: '👔'
    }
  ];

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % testimonials.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  return (
    <section className="testimonials-section">
      <div className="testimonials-container">
        <button className="slider-arrow arrow-left" onClick={prevSlide}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path d="M15 18l-6-6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>

        <div className="testimonials-content">
          <div className="testimonial-slide">
            <div className="testimonial-avatar-large">{testimonials[currentSlide].image}</div>
            <p className="testimonial-quote">{testimonials[currentSlide].quote}</p>
            <div className="testimonial-author-info">
              <div className="author-name-large">{testimonials[currentSlide].name}</div>
              <div className="author-details">
                {testimonials[currentSlide].role} {'в'} {testimonials[currentSlide].company}
              </div>
            </div>
          </div>

          <div className="slider-dots">
            {testimonials.map((_, index) => (
              <button
                key={index}
                className={`dot ${index === currentSlide ? 'active' : ''}`}
                onClick={() => goToSlide(index)}
              />
            ))}
          </div>
        </div>

        <button className="slider-arrow arrow-right" onClick={nextSlide}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path d="M9 18l6-6-6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
      </div>
    </section>
  );
};

export default TestimonialsSlider;

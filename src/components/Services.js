import Title from './Title';
import { services } from '../data';
function Services() {
  return (
    <section className='section services' id='services'>
      <Title t1='our' t2='services' />
      <div className='section-center services-center'>
        {services.map((s) => {
          return (
            <article className='service' key={s.id}>
              <span className='service-icon'>
                <i className={s.icon}></i>
              </span>
              <div className='service-info'>
                <h4 className='service-title'>{s.title}</h4>
                <p className='service-text'>{s.text}</p>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
export default Services;

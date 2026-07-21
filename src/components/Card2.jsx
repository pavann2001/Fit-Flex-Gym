import React from 'react'
import { PLANS } from '../utils/Plans.js'

const Card2 = () => {
  return (
    <article className="card2-container">
      <h2>Membership Details</h2>

      <aside className="card2-cards">
        {PLANS.map((plan, index) => (
          <div key={plan.id || plan.name || index} className="card">
            <h2>{plan.name}</h2>
            <h4>Fee: ₹ {plan.fee}</h4>

            <ul>
              {plan.details.map((item, detailIndex) => (
                <li key={detailIndex}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </aside>
    </article>
  )
}

export default Card2
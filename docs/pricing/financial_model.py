"""DEL membership financial model (planning only; docs/pricing/FINANCIAL_MODEL.md).

All inputs are ASSUMPTIONS to edit, not facts. Run: python3 docs/pricing/financial_model.py
Monthly contribution = what DEL keeps per month after payment fees, refunds, delivery, support and (optionally) an
instructor pool. Fixed AWS cost comes from docs/AWS_COSTS.md (~$52/month). Prices are tax-exclusive (tax passes through).
"""
CARD_PCT, CARD_FIXED = 0.029, 0.30      # Stripe US card fee (verify stripe.com/pricing before launch)
BILLING_PCT = 0.007                     # Stripe Billing pay-as-you-go (third-party sources; verify)
REFUND_RATE = 0.03                      # share of charges refunded
DELIVERY_PER_SUB = 0.30                 # CloudFront/S3 video delivery per active member per month (~3 GB)
SUPPORT_PER_SUB = 0.50                  # support time per member per month
FIXED_MONTHLY = 52.0                    # docs/AWS_COSTS.md fixed infrastructure

def net_charge(price):
    fee = price * (CARD_PCT + BILLING_PCT) + CARD_FIXED
    return price * (1 - REFUND_RATE) - fee

def per_member_month(price, months, pool_share=0.0):
    """Net per member per month for a plan billed every `months` months; pool_share = instructor pool fraction."""
    net = net_charge(price) / months
    return net * (1 - pool_share) - DELIVERY_PER_SUB - SUPPORT_PER_SUB

def scenario(members, monthly_price=29.99, annual_price=249.99, annual_mix=0.5, pool_share=0.0):
    m = per_member_month(monthly_price, 1, pool_share)
    a = per_member_month(annual_price, 12, pool_share)
    contribution = members * ((1 - annual_mix) * m + annual_mix * a)
    return round(contribution - FIXED_MONTHLY, 2)

def cash_first_month(members, monthly_price=29.99, annual_price=249.99, annual_mix=0.5):
    """Cash collected in the month members join (annual paid up front) vs earned revenue (1/12 per month)."""
    cash = members * ((1 - annual_mix) * monthly_price + annual_mix * annual_price)
    earned = members * ((1 - annual_mix) * monthly_price + annual_mix * annual_price / 12)
    return round(cash, 2), round(earned, 2)

def members_after(months, start, monthly_churn):
    return round(start * (1 - monthly_churn) ** months)

if __name__ == '__main__':
    print('Net per member per month: monthly $%.2f | annual $%.2f (no pool)' % (per_member_month(29.99, 1), per_member_month(249.99, 12)))
    print('Net per member per month with a 30%% pool: monthly $%.2f | annual $%.2f' % (per_member_month(29.99, 1, .3), per_member_month(249.99, 12, .3)))
    print('Break-even members (50/50 mix, no pool): %d' % next(n for n in range(1, 1000) if scenario(n) > 0))
    for n in (25, 50, 100, 250, 500, 1000):
        print(f'{n:5} members  contribution/month no pool ${scenario(n):>10,.2f}  with 30% pool ${scenario(n, pool_share=.3):>10,.2f}  cash vs earned month 1 {cash_first_month(n)}')
    for churn in (0.05, 0.10, 0.15):
        print(f'monthly churn {churn:.0%}: 100 monthly members after 12 months = {members_after(12, 100, churn)}')

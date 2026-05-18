import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { Check, Printer, ShoppingBag, Mail } from 'lucide-react';

export default function OrderConfirmation() {
  const { language, t } = useLanguage();
  const [order, setOrder] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    try {
      const savedOrder = localStorage.getItem('kalla_last_order');
      if (savedOrder) {
        setOrder(JSON.parse(savedOrder));
      } else {
        navigate('/products');
      }
    } catch (e) {
      console.error('Error reading order data', e);
      navigate('/products');
    }
  }, [navigate]);

  const handlePrint = () => {
    window.print();
  };

  if (!order) return null;

  return (
    <div className="page-transition py-8 max-w-3xl mx-auto space-y-8 print:py-0 print:my-0">
      
      {/* 1. Success Message Panel */}
      <div className="text-center space-y-4 print:hidden">
        <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-green-50 border border-green-200 text-green-600">
          <Check className="h-6 w-6" />
        </div>
        <span className="text-[10px] font-bold uppercase tracking-widest text-brand-gold block">
          {t('registrationSuccess')}
        </span>
        <h1 className="font-serif text-3xl font-light text-brand-obsidian sm:text-4xl">
          {language === 'ar' ? (
            <>
              تم حجز <span className="editorial-title text-brand-clay">الدفعة الفنية واقتناؤها</span>
            </>
          ) : (
            <>
              Batch <span className="editorial-title text-brand-clay">Acquired</span>
            </>
          )}
        </h1>
        <p className="max-w-md text-xs text-brand-muted mx-auto leading-relaxed">
          {t('successDesc')}
        </p>
      </div>

      {/* 2. Printed Receipt Card */}
      <div className="bg-white border border-brand-border p-8 md:p-10 space-y-8 shadow-sm print:border-none print:shadow-none print:p-0">
        
        {/* Receipt Header */}
        <div className="flex justify-between items-baseline border-b border-brand-border pb-6">
          <div className="space-y-1">
            <span className="font-serif text-xl font-bold tracking-tight text-brand-obsidian">{t('receiptHeader')}</span>
            <span className="text-[9px] text-brand-muted block uppercase tracking-widest">{t('slowDesignCollective')}</span>
          </div>
          <div className={`${language === 'ar' ? 'text-left' : 'text-right'} space-y-1`}>
            <span className="text-xs font-semibold text-brand-obsidian block">{order.orderId}</span>
            <span className="text-[9px] text-brand-muted block uppercase tracking-wider">{order.date}</span>
          </div>
        </div>

        {/* Shipping & Billing details splits */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs border-b border-brand-border pb-6">
          <div className="space-y-1.5">
            <h4 className="text-[10px] font-bold uppercase tracking-wider text-brand-obsidian">{t('shipmentRegistered')}</h4>
            <div className="text-brand-muted space-y-0.5">
              <p className="font-semibold text-brand-obsidian">{order.customer.name}</p>
              <p>{order.customer.address}</p>
              <p>{order.customer.city}, {order.customer.zipCode}</p>
              <p>{order.customer.country}</p>
            </div>
          </div>
          <div className={`space-y-1.5 flex flex-col ${language === 'ar' ? 'md:items-start' : 'md:items-end'}`}>
            <h4 className="text-[10px] font-bold uppercase tracking-wider text-brand-obsidian">{t('notificationDispatch')}</h4>
            <div className={`text-brand-muted space-y-0.5 flex flex-col ${language === 'ar' ? 'md:items-start' : 'md:items-end'}`}>
              <span className="flex items-center gap-1.5 font-semibold text-brand-obsidian">
                <Mail className="h-3.5 w-3.5 text-brand-gold" />
                <span>{order.customer.email}</span>
              </span>
              <p className={`max-w-[200px] mt-1 text-[9px] text-brand-muted leading-relaxed ${
                language === 'ar' ? 'text-right' : 'text-left'
              }`}>
                {t('emailCourierNote')}
              </p>
            </div>
          </div>
        </div>

        {/* Tabulated Item summary */}
        <div className="space-y-4">
          <h4 className="text-[10px] font-bold uppercase tracking-wider text-brand-obsidian">{t('acquiredItems')}</h4>
          
          <table className="w-full text-xs text-left border-collapse">
            <thead>
              <tr className={`border-b border-brand-border pb-2 text-[9px] font-bold uppercase tracking-wider text-brand-muted ${
                language === 'ar' ? 'text-right' : 'text-left'
              }`}>
                <th className="py-2">{t('itemDesign')}</th>
                <th className="py-2 text-center">{t('qty')}</th>
                <th className="py-2 text-right">{t('cost')}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-brand-sand">
              {order.items.map((item, idx) => (
                <tr key={idx} className="text-brand-muted">
                  <td className={`py-3 ${language === 'ar' ? 'text-right' : 'text-left'}`}>
                    <span className="font-semibold text-brand-obsidian block">
                      {language === 'ar' ? item.nameAr || item.name : item.name}
                    </span>
                    <span className="text-[9px] uppercase tracking-wider block text-brand-gold">{t(item.category)}</span>
                  </td>
                  <td className="py-3 text-center font-semibold text-brand-obsidian">{item.quantity}</td>
                  <td className="py-3 text-right font-semibold text-brand-obsidian">${(item.price * item.quantity).toFixed(2)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Totals Box */}
        <div className={`border-t border-brand-border pt-6 flex flex-col ${
          language === 'ar' ? 'items-start' : 'items-end'
        } gap-3 text-xs`}>
          <div className="w-full max-w-[240px] space-y-2.5 text-brand-muted">
            <div className="flex justify-between">
              <span>{t('itemsTotal')}</span>
              <span className="font-semibold text-brand-obsidian">${order.totals.subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span>{t('courierDelivery')}</span>
              {order.totals.shipping === 0 ? (
                <span className="font-semibold text-green-600 uppercase tracking-widest text-[9px]">{t('complimentary')}</span>
              ) : (
                <span className="font-semibold text-brand-obsidian">${order.totals.shipping.toFixed(2)}</span>
              )}
            </div>
            <div className="flex justify-between border-t border-brand-border pt-3 font-bold uppercase tracking-wider text-brand-obsidian">
              <span>{t('totalDebited')}</span>
              <span className="text-brand-clay font-bold">${order.totals.grandTotal.toFixed(2)}</span>
            </div>
          </div>
        </div>

        {/* Small batch terms block */}
        <div className="border-t border-brand-border pt-6 text-center text-[9px] text-brand-muted leading-relaxed uppercase tracking-wider">
          {t('finalRegistryNote')}
        </div>

      </div>

      {/* 3. Action Buttons */}
      <div className="flex flex-wrap gap-4 justify-center print:hidden">
        <button
          onClick={handlePrint}
          className="flex items-center gap-2 border border-brand-border bg-white text-brand-obsidian px-6 py-3.5 text-xs font-semibold uppercase tracking-widest hover:border-brand-gold hover:text-brand-gold transition-all duration-300 cursor-pointer"
        >
          <Printer className="h-4 w-4" />
          <span>{t('printReceipt')}</span>
        </button>
        <Link
          to="/products"
          className="flex items-center gap-2 bg-brand-obsidian text-white px-6 py-3.5 text-xs font-semibold uppercase tracking-widest hover:bg-brand-clay transition-all duration-300 cursor-pointer"
        >
          <ShoppingBag className="h-4 w-4" />
          <span>{t('continueJourney')}</span>
        </Link>
      </div>

    </div>
  );
}

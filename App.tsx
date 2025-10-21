import { useState } from 'react'
import { Navigation } from './components/Navigation'
import { HeroSection } from './components/HeroSection'
import { AboutSection } from './components/AboutSection'
import { ServicesSection } from './components/ServicesSection'
import { ProcessSection } from './components/ProcessSection'
import { CasesSection } from './components/CasesSection'
import { PricingSection } from './components/PricingSection'
import { ContactSection } from './components/ContactSection'

export default function App() {
  const [activeSection, setActiveSection] = useState('hero')

  const scrollToSection = (sectionId: string) => {
    setActiveSection(sectionId)
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <div className="min-h-screen bg-white">
      <Navigation activeSection={activeSection} onSectionChange={scrollToSection} />
      
      <main>
        <div id="hero">
          <HeroSection />
        </div>
        
        <div id="about">
          <AboutSection />
        </div>
        
        <div id="services">
          <ServicesSection />
        </div>
        
        <div id="process">
          <ProcessSection />
        </div>
        
        <div id="cases">
          <CasesSection />
        </div>
        
        <div id="pricing">
          <PricingSection />
        </div>
        
        <div id="contact">
          <ContactSection />
        </div>
      </main>

      <footer className="bg-gray-900 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="space-y-4">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center p-1">
                  <div className="grid grid-cols-2 gap-0.5 w-full h-full">
                    <div className="bg-white rounded-sm flex items-center justify-center">
                      <span className="text-[6px] font-bold text-blue-600">S</span>
                    </div>
                    <div className="bg-white rounded-sm flex items-center justify-center">
                      <span className="text-[6px] font-bold text-blue-600">B</span>
                    </div>
                    <div className="bg-white rounded-sm flex items-center justify-center">
                      <span className="text-[6px] font-bold text-blue-600">S</span>
                    </div>
                    <div className="bg-white rounded-sm"></div>
                  </div>
                </div>
                <span className="text-xl font-medium">Sale by Sale</span>
              </div>
              <p className="text-gray-400 text-sm">
                Эксперты по внедрению CRM и автоматизации продаж
              </p>
            </div>
            
            <div>
              <h4 className="font-medium mb-4">Услуги</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>Внедрение amoCRM</li>
                <li>Построение отдела продаж</li>
                <li>Аудит продаж</li>
                <li>Автоматизация процессов</li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-medium mb-4">Компания</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>О нас</li>
                <li>Команда</li>
                <li>Кейсы</li>
                <li>Блог</li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-medium mb-4">Контакты</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>+7 (495) 123-45-67</li>
                <li>info@salebysale.ru</li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm text-gray-400">
            <p>&copy; 2024 Sale by Sale. Все права защищены.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
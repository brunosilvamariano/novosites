'use client'

import { useLayoutEffect, useRef } from 'react'
import { Icon } from '@/components/Icon'
import { initializeNavigation } from '@/components/navigation'

import { whatsappHref } from '@/components/whatsapp'

export function SiteHeader() {
  const header = useRef<HTMLElement>(null)
  const navigation = useRef<ReturnType<typeof initializeNavigation> | null>(null)

  useLayoutEffect(() => {
    if (!header.current) return
    const controller = initializeNavigation(header.current)
    navigation.current = controller
    return () => {
      controller.dispose()
      navigation.current = null
    }
  }, [])

  return (
    <header
      ref={header}
      className="header-area header-sticky"
      onClick={event => navigation.current?.handleClick(event)}
    >
      <div className="container">
          <div className="row">
              <div className="col-12">
                  <nav className="main-nav" aria-label="Navegação principal">
                      <a href="#top" className="logo" aria-label="Nítiva Higienização, voltar ao topo">
                          <img src="/nitiva.svg" width="38" height="38" alt="" /><span className="brand-name">Nítiva <small>Higienização</small></span>
                      </a>
                      <div className="search-input">
                        <form id="search" action="#">
                          <input type="search" aria-label="Buscar serviços" placeholder="Buscar serviços" id='searchText' name="searchKeyword" />
                          <Icon name="search" />
                        </form>
                      </div>
                      <button type='button' className='menu-trigger' aria-label='Menu' aria-controls='site-navigation' aria-expanded='false'>
                          <span aria-hidden='true'></span>
                      </button>
                      <ul className="nav" id="site-navigation">
                        
                        <li className="scroll-to-section"><a href="#services">Serviços</a></li>
                        <li className="scroll-to-section"><a href="#courses">Resultados</a></li>
                        <li className="scroll-to-section"><a href="#team">Quando higienizar</a></li>
                        <li className="scroll-to-section"><a href="#events">Como contratar</a></li>
                        <li className="scroll-to-section nav-quote-item">
                          <a className="nav-quote" href={whatsappHref('Olá, equipe da Nítiva! Gostaria de saber o valor e a disponibilidade para atendimento.')} target="_blank" rel="noopener noreferrer">
                            <Icon name="whatsapp" /><span>Pedir orçamento</span>
                          </a>
                        </li>
                    </ul>   
                      </nav>
              </div>
          </div>
      </div>
    </header>
  )
}

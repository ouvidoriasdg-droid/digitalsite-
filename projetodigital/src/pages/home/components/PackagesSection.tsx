
import { useState, useEffect } from 'react';
import Button from '../../../components/base/Button';

export default function PackagesSection() {
  const [activeNetwork, setActiveNetwork] = useState('instagram');
  const [activeServiceTypes, setActiveServiceTypes] = useState({
    instagram: 'seguidores',
    facebook: 'seguidores',
    tiktok: 'seguidores',
    youtube: 'inscritos',
    x: 'seguidores',
    kwai: 'seguidores'
  });

  // Listen for custom event from ServicesSection
  useEffect(() => {
    const handleChangeTab = (event: CustomEvent) => {
      setActiveNetwork(event.detail.network);
      // Scroll to the specific network section
      const element = document.getElementById(`packages-${event.detail.network}`);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    };

    window.addEventListener('changePackageTab', handleChangeTab as EventListener);
    
    return () => {
      window.removeEventListener('changePackageTab', handleChangeTab as EventListener);
    };
  }, []);

  const serviceTypes = {
    instagram: {
      'seguidores': {
        id: 'seguidores',
        name: 'Seguidores',
        icon: 'ri-user-add-line',
        packages: [
          {
            amount: '100',
            price: 'R$ 12,90',
            originalPrice: 'R$ 19,90',
            popular: true,
            features: ['Entrega em 24h', 'Seguidores reais', 'Garantia 30 dias'],
            link: 'https://payment.ticto.app/O3A0B4747'
          },
          {
            amount: '250',
            price: 'R$ 34,90',
            originalPrice: 'R$ 49,90',
            popular: false,
            features: ['Entrega em 24h', 'Seguidores reais', 'Garantia 30 dias'],
            link: 'https://payment.ticto.app/O92370589'
          },
          {
            amount: '500',
            price: 'R$ 59,90',
            originalPrice: 'R$ 89,90',
            popular: false,
            features: [
              'Entrega em 24h',
              'Seguidores reais',
              'Garantia 30 dias',
              'Suporte premium'
            ],
            link: 'https://payment.ticto.app/O818BC414'
          },
          {
            amount: '1.000',
            price: 'R$ 109,90',
            originalPrice: 'R$ 159,90',
            popular: false,
            features: [
              'Entrega em 48h',
              'Seguidores reais',
              'Garantia 60 dias',
              'Suporte premium'
            ],
            link: 'https://payment.ticto.app/O33B14900'
          },
          {
            amount: '2.000',
            price: 'R$ 199,90',
            originalPrice: 'R$ 299,90',
            popular: false,
            features: [
              'Entrega em 72h',
              'Seguidores reais',
              'Garantia 90 dias',
              'Suporte premium',
              'Relatório detalhado'
            ],
            link: 'https://payment.ticto.app/OE748034D'
          },
          {
            amount: '3.000',
            price: 'R$ 279,90',
            originalPrice: 'R$ 399,90',
            popular: false,
            features: [
              'Entrega em 5 dias',
              'Seguidores reais',
              'Garantia 90 dias',
              'Suporte premium',
              'Relatório detalhado'
            ],
            link: 'https://payment.ticto.app/O74900D00'
          },
          {
            amount: '5.000',
            price: 'R$ 449,90',
            originalPrice: 'R$ 649,90',
            popular: false,
            features: [
              'Entrega em 7 dias',
              'Seguidores reais',
              'Garantia 120 dias',
              'Suporte premium',
              'Relatório detalhado',
              'Consultoria gratuita'
            ],
            link: 'https://payment.ticto.app/OCB60326F'
          }
        ]
      },
      'curtidas-brasileiras': {
        id: 'curtidas-brasileiras',
        name: 'Curtidas Brasileiras',
        icon: 'ri-heart-line',
        packages: [
          {
            amount: '500',
            price: 'R$ 14,90',
            originalPrice: 'R$ 24,90',
            popular: false,
            features: ['Entrega em 1h', 'Curtidas brasileiras', 'Garantia 15 dias'],
            link: 'https://payment.ticto.app/O6181E357'
          },
          {
            amount: '1.000',
            price: 'R$ 29,90',
            originalPrice: 'R$ 44,90',
            popular: true,
            features: ['Entrega em 2h', 'Curtidas brasileiras', 'Garantia 30 dias'],
            link: 'https://payment.ticto.app/O9653B659'
          },
          {
            amount: '2.000',
            price: 'R$ 59,90',
            originalPrice: 'R$ 89,90',
            popular: false,
            features: ['Entrega em 4h', 'Curtidas brasileiras', 'Garantia 30 dias'],
            link: 'https://payment.ticto.app/O7A4EC32C'
          },
          {
            amount: '3.000',
            price: 'R$ 89,90',
            originalPrice: 'R$ 134,90',
            popular: false,
            features: ['Entrega em 6h', 'Curtidas brasileiras', 'Garantia 45 dias'],
            link: 'https://payment.ticto.app/O5271628A'
          },
          {
            amount: '5.000',
            price: 'R$ 129,90',
            originalPrice: 'R$ 194,90',
            popular: false,
            features: ['Entrega em 8h', 'Curtidas brasileiras', 'Garantia 45 dias'],
            link: 'https://payment.ticto.app/OF1018EA3'
          },
          {
            amount: '10.000',
            price: 'R$ 249,90',
            originalPrice: 'R$ 374,90',
            popular: false,
            features: ['Entrega em 12h', 'Curtidas brasileiras', 'Garantia 60 dias'],
            link: 'https://payment.ticto.app/O80F0CB01'
          }
        ]
      },
      'curtidas-mundiais': {
        id: 'curtidas-mundiais',
        name: 'Curtidas Mundiais',
        icon: 'ri-heart-line',
        packages: [
          {
            amount: '500',
            price: 'R$ 10,90',
            originalPrice: 'R$ 16,90',
            popular: false,
            features: ['Entrega em 1h', 'Curtidas mundiais', 'Garantia 15 dias'],
            link: 'https://payment.ticto.app/O2B7235AA'
          },
          {
            amount: '1.000',
            price: 'R$ 19,90',
            originalPrice: 'R$ 29,90',
            popular: true,
            features: ['Entrega em 2h', 'Curtidas mundiais', 'Garantia 30 dias'],
            link: 'https://payment.ticto.app/O02A8C06A'
          },
          {
            amount: '2.000',
            price: 'R$ 39,90',
            originalPrice: 'R$ 59,90',
            popular: false,
            features: ['Entrega em 4h', 'Curtidas mundiais', 'Garantia 30 dias'],
            link: 'https://payment.ticto.app/OBCBBDBC7'
          },
          {
            amount: '3.000',
            price: 'R$ 59,90',
            originalPrice: 'R$ 89,90',
            popular: false,
            features: ['Entrega em 6h', 'Curtidas mundiais', 'Garantia 45 dias'],
            link: 'https://payment.ticto.app/O56EF78D1'
          },
          {
            amount: '5.000',
            price: 'R$ 89,90',
            originalPrice: 'R$ 134,90',
            popular: false,
            features: ['Entrega em 8h', 'Curtidas mundiais', 'Garantia 45 dias'],
            link: 'https://payment.ticto.app/O56EF78D1'
          },
          {
            amount: '10.000',
            price: 'R$ 159,90',
            originalPrice: 'R$ 239,90',
            popular: false,
            features: ['Entrega em 12h', 'Curtidas mundiais', 'Garantia 60 dias'],
            link: 'https://payment.ticto.app/O7FDF5926'
          }
        ]
      },
      'visualizacoes': {
        id: 'visualizacoes',
        name: 'Visualizações',
        icon: 'ri-eye-line',
        packages: [
          {
            amount: '500',
            price: 'R$ 10,90',
            originalPrice: 'R$ 16,90',
            popular: false,
            features: ['Entrega em 30min', 'Views reais', 'Garantia 15 dias'],
            link: 'https://payment.ticto.app/OD3ADB6B2'
          },
          {
            amount: '1.000',
            price: 'R$ 19,90',
            originalPrice: 'R$ 29,90',
            popular: true,
            features: ['Entrega em 1h', 'Views reais', 'Garantia 30 dias'],
            link: 'https://payment.ticto.app/OB5BB253A'
          },
          {
            amount: '2.000',
            price: 'R$ 34,90',
            originalPrice: 'R$ 52,90',
            popular: false,
            features: ['Entrega em 2h', 'Views reais', 'Garantia 30 dias'],
            link: 'https://payment.ticto.app/OE10CDB12'
          },
          {
            amount: '5.000',
            price: 'R$ 74,90',
            originalPrice: 'R$ 112,90',
            popular: false,
            features: ['Entrega em 4h', 'Views reais', 'Garantia 45 dias'],
            link: 'https://payment.ticto.app/O68BE35D3'
          },
          {
            amount: '10.000',
            price: 'R$ 139,90',
            originalPrice: 'R$ 209,90',
            popular: false,
            features: ['Entrega em 6h', 'Views reais', 'Garantia 45 dias'],
            link: 'https://payment.ticto.app/OC40221C0'
          }
        ]
      }
    },
    facebook: {
      'seguidores': {
        id: 'seguidores',
        name: 'Seguidores',
        icon: 'ri-user-add-line',
        packages: [
          {
            amount: '500',
            price: 'R$ 19,90',
            originalPrice: 'R$ 29,90',
            popular: false,
            features: ['Entrega em 24h', 'Seguidores reais', 'Garantia 30 dias'],
            link: 'https://payment.ticto.app/OBBA3B8E5'
          },
          {
            amount: '2.000',
            price: 'R$ 79,90',
            originalPrice: 'R$ 119,90',
            popular: true,
            features: [
              'Entrega em 48h',
              'Seguidores reais',
              'Garantia 30 dias',
              'Suporte premium'
            ],
            link: 'https://payment.ticto.app/O49B093F5'
          },
          {
            amount: '3.000',
            price: 'R$ 119,90',
            originalPrice: 'R$ 179,90',
            popular: false,
            features: [
              'Entrega em 72h',
              'Seguidores reais',
              'Garantia 60 dias',
              'Suporte premium'
            ],
            link: 'https://payment.ticto.app/O448AEB74'
          },
          {
            amount: '5.000',
            price: 'R$ 199,90',
            originalPrice: 'R$ 299,90',
            popular: false,
            features: [
              'Entrega em 5 dias',
              'Seguidores reais',
              'Garantia 90 dias',
              'Suporte premium',
              'Relatório detalhado'
            ],
            link: 'https://payment.ticto.app/O847EA04A'
          },
          {
            amount: '10.000',
            price: 'R$ 399,90',
            originalPrice: 'R$ 599,90',
            popular: false,
            features: [
              'Entrega em 7 dias',
              'Seguidores reais',
              'Garantia 90 dias',
              'Suporte premium',
              'Relatório detalhado'
            ],
            link: 'https://payment.ticto.app/O36FF9B7D'
          }
        ]
      },
      'curtidas': {
        id: 'curtidas',
        name: 'Curtidas',
        icon: 'ri-heart-line',
        packages: [
          {
            amount: '500',
            price: 'R$ 14,90',
            originalPrice: 'R$ 22,90',
            popular: false,
            features: ['Entrega em 2h', 'Curtidas reais', 'Garantia 15 dias'],
            link: 'https://payment.ticto.app/OF90BA39D'
          },
          {
            amount: '1.000',
            price: 'R$ 29,90',
            originalPrice: 'R$ 44,90',
            popular: true,
            features: ['Entrega em 4h', 'Curtidas reais', 'Garantia 30 dias'],
            link: 'https://payment.ticto.app/OFEAD237A'
          },
          {
            amount: '2.000',
            price: 'R$ 59,90',
            originalPrice: 'R$ 89,90',
            popular: false,
            features: ['Entrega em 6h', 'Curtidas reais', 'Garantia 30 dias'],
            link: 'https://payment.ticto.app/O0949BE23'
          },
          {
            amount: '3.000',
            price: 'R$ 89,90',
            originalPrice: 'R$ 134,90',
            popular: false,
            features: ['Entrega em 8h', 'Curtidas reais', 'Garantia 45 dias'],
            link: 'https://payment.ticto.app/O3AE1D604'
          },
          {
            amount: '5.000',
            price: 'R$ 149,90',
            originalPrice: 'R$ 224,90',
            popular: false,
            features: ['Entrega em 12h', 'Curtidas reais', 'Garantia 45 dias'],
            link: 'https://payment.ticto.app/O91F18B11'
          },
          {
            amount: '10.000',
            price: 'R$ 299,90',
            originalPrice: 'R$ 449,90',
            popular: false,
            features: ['Entrega em 24h', 'Curtidas reais', 'Garantia 60 dias'],
            link: 'https://payment.ticto.app/O24140C1F'
          }
        ]
      },
      'visualizacoes': {
        id: 'visualizacoes',
        name: 'Visualizações',
        icon: 'ri-eye-line',
        packages: [
          {
            amount: '500',
            price: 'R$ 19,90',
            originalPrice: 'R$ 29,90',
            popular: false,
            features: ['Entrega em 1h', 'Views reais', 'Garantia 15 dias'],
            link: 'https://payment.ticto.app/OA57E507F'
          },
          {
            amount: '1.000',
            price: 'R$ 34,90',
            originalPrice: 'R$ 52,90',
            popular: true,
            features: ['Entrega em 2h', 'Views reais', 'Garantia 30 dias'],
            link: 'https://payment.ticto.app/O924A4B6D'
          },
          {
            amount: '2.000',
            price: 'R$ 64,90',
            originalPrice: 'R$ 97,90',
            popular: false,
            features: ['Entrega em 4h', 'Views reais', 'Garantia 30 dias'],
            link: 'https://payment.ticto.app/O66FDF930'
          },
          {
            amount: '3.000',
            price: 'R$ 89,90',
            originalPrice: 'R$ 134,90',
            popular: false,
            features: ['Entrega em 6h', 'Views reais', 'Garantia 45 dias'],
            link: 'https://payment.ticto.app/OBFC59D32'
          },
          {
            amount: '5.000',
            price: 'R$ 139,90',
            originalPrice: 'R$ 209,90',
            popular: false,
            features: ['Entrega em 8h', 'Views reais', 'Garantia 45 dias'],
            link: 'https://payment.ticto.app/O0394A297'
          },
          {
            amount: '10.000',
            price: 'R$ 249,90',
            originalPrice: 'R$ 374,90',
            popular: false,
            features: ['Entrega em 12h', 'Views reais', 'Garantia 60 dias'],
            link: 'https://payment.ticto.app/OF357984E'
          }
        ]
      }
    },
    tiktok: {
      'seguidores': {
        id: 'seguidores',
        name: 'Seguidores',
        icon: 'ri-user-add-line',
        packages: [
          {
            amount: '500',
            price: 'R$ 34,90',
            originalPrice: 'R$ 52,90',
            popular: false,
            features: ['Entrega em 24h', 'Seguidores reais', 'Garantia 30 dias'],
            link: 'https://payment.ticto.app/OD5808006'
          },
          {
            amount: '1.000',
            price: 'R$ 69,90',
            originalPrice: 'R$ 104,90',
            popular: true,
            features: [
              'Entrega em 24h',
              'Seguidores reais',
              'Garantia 30 dias',
              'Suporte premium'
            ],
            link: 'https://payment.ticto.app/O706F3A7B'
          },
          {
            amount: '2.000',
            price: 'R$ 139,90',
            originalPrice: 'R$ 209,90',
            popular: false,
            features: [
              'Entrega em 48h',
              'Seguidores reais',
              'Garantia 60 dias',
              'Suporte premium'
            ],
            link: 'https://payment.ticto.app/OB400CBBC'
          },
          {
            amount: '3.000',
            price: 'R$ 199,90',
            originalPrice: 'R$ 299,90',
            popular: false,
            features: [
              'Entrega em 72h',
              'Seguidores reais',
              'Garantia 90 dias',
              'Suporte premium'
            ],
            link: 'https://payment.ticto.app/O0E11CB98'
          },
          {
            amount: '5.000',
            price: 'R$ 319,90',
            originalPrice: 'R$ 479,90',
            popular: false,
            features: [
              'Entrega em 5 dias',
              'Seguidores reais',
              'Garantia 90 dias',
              'Suporte premium'
            ],
            link: 'https://payment.ticto.app/OBDDD6682'
          },
          {
            amount: '10.000',
            price: 'R$ 599,90',
            originalPrice: 'R$ 899,90',
            popular: false,
            features: [
              'Entrega em 7 dias',
              'Seguidores reais',
              'Garantia 120 dias',
              'Suporte premium'
            ],
            link: 'https://payment.ticto.app/OD6F9D23B'
          }
        ]
      },
      'curtidas': {
        id: 'curtidas',
        name: 'Curtidas',
        icon: 'ri-heart-line',
        packages: [
          {
            amount: '500',
            price: 'R$ 14,90',
            originalPrice: 'R$ 22,90',
            popular: false,
            features: ['Entrega em 1h', 'Curtidas reais', 'Garantia 15 dias'],
            link: 'https://payment.ticto.app/O0D51FAA5'
          },
          {
            amount: '1.000',
            price: 'R$ 29,90',
            originalPrice: 'R$ 44,90',
            popular: true,
            features: ['Entrega em 2h', 'Curtidas reais', 'Garantia 30 dias'],
            link: 'https://payment.ticto.app/OF0E770FB'
          },
          {
            amount: '2.000',
            price: 'R$ 59,90',
            originalPrice: 'R$ 89,90',
            popular: false,
            features: ['Entrega em 4h', 'Curtidas reais', 'Garantia 30 dias'],
            link: 'https://payment.ticto.app/OC72DE78C'
          },
          {
            amount: '3.000',
            price: 'R$ 89,90',
            originalPrice: 'R$ 134,90',
            popular: false,
            features: ['Entrega em 6h', 'Curtidas reais', 'Garantia 45 dias'],
            link: 'https://payment.ticto.app/OFB36554C'
          },
          {
            amount: '5.000',
            price: 'R$ 149,90',
            originalPrice: 'R$ 224,90',
            popular: false,
            features: ['Entrega em 8h', 'Curtidas reais', 'Garantia 45 dias'],
            link: 'https://payment.ticto.app/O4BCC224D'
          },
          {
            amount: '10.000',
            price: 'R$ 299,90',
            originalPrice: 'R$ 449,90',
            popular: false,
            features: ['Entrega em 12h', 'Curtidas reais', 'Garantia 60 dias'],
            link: 'https://payment.ticto.app/O1166611F'
          }
        ]
      },
      'visualizacoes': {
        id: 'visualizacoes',
        name: 'Visualizações',
        icon: 'ri-eye-line',
        packages: [
          {
            amount: '500',
            price: 'R$ 10,90',
            originalPrice: 'R$ 16,90',
            popular: false,
            features: ['Entrega em 30min', 'Views reais', 'Garantia 15 dias'],
            link: 'https://payment.ticto.app/ODC29EE7B'
          },
          {
            amount: '1.000',
            price: 'R$ 19,90',
            originalPrice: 'R$ 29,90',
            popular: true,
            features: ['Entrega em 1h', 'Views reais', 'Garantia 30 dias'],
            link: 'https://payment.ticto.app/OF0E40F27'
          },
          {
            amount: '2.000',
            price: 'R$ 34,90',
            originalPrice: 'R$ 52,90',
            popular: false,
            features: ['Entrega em 2h', 'Views reais', 'Garantia 30 dias'],
            link: 'https://payment.ticto.app/OFD3D0FC7'
          },
          {
            amount: '3.000',
            price: 'R$ 49,90',
            originalPrice: 'R$ 74,90',
            popular: false,
            features: ['Entrega em 3h', 'Views reais', 'Garantia 45 dias'],
            link: 'https://payment.ticto.app/O795DD5EA'
          },
          {
            amount: '5.000',
            price: 'R$ 74,90',
            originalPrice: 'R$ 112,90',
            popular: false,
            features: ['Entrega em 4h', 'Views reais', 'Garantia 45 dias'],
            link: 'https://payment.ticto.app/OCF6AB92B'
          },
          {
            amount: '10.000',
            price: 'R$ 139,90',
            originalPrice: 'R$ 209,90',
            popular: false,
            features: ['Entrega em 6h', 'Views reais', 'Garantia 60 dias'],
            link: 'https://payment.ticto.app/OB613F001'
          }
        ]
      }
    },
    youtube: {
      'inscritos': {
        id: 'inscritos',
        name: 'Inscritos',
        icon: 'ri-user-add-line',
        packages: [
          {
            amount: '100',
            price: 'R$ 19,90',
            originalPrice: 'R$ 29,90',
            popular: false,
            features: ['Entrega em 48h', 'Inscritos reais', 'Garantia 30 dias'],
            link: 'https://payment.ticto.app/O8B763F4E'
          },
          {
            amount: '300',
            price: 'R$ 59,90',
            originalPrice: 'R$ 89,90',
            popular: true,
            features: [
              'Entrega em 72h',
              'Inscritos reais',
              'Garantia 30 dias',
              'Suporte premium'
            ],
            link: 'https://payment.ticto.app/O7172BAB0'
          },
          {
            amount: '500',
            price: 'R$ 99,90',
            originalPrice: 'R$ 149,90',
            popular: false,
            features: [
              'Entrega em 5 dias',
              'Inscritos reais',
              'Garantia 60 dias',
              'Suporte premium'
            ],
            link: 'https://payment.ticto.app/ODA18A03E'
          },
          {
            amount: '1.000',
            price: 'R$ 149,90',
            originalPrice: 'R$ 224,90',
            popular: false,
            features: [
              'Entrega em 7 dias',
              'Inscritos reais',
              'Garantia 90 dias',
              'Suporte premium',
              'Relatório detalhado'
            ],
            link: 'https://payment.ticto.app/O58C65AF9'
          },
          {
            amount: '1.500',
            price: 'R$ 239,90',
            originalPrice: 'R$ 359,90',
            popular: false,
            features: [
              'Entrega em 10 dias',
              'Inscritos reais',
              'Garantia 120 dias',
              'Suporte premium',
              'Relatório detalhado'
            ],
            link: 'https://payment.ticto.app/O75631EC5'
          },
          {
            amount: '2.000',
            price: 'R$ 329,90',
            originalPrice: 'R$ 494,90',
            popular: false,
            features: [
              'Entrega em 12 dias',
              'Inscritos reais',
              'Garantia 120 dias',
              'Suporte premium',
              'Relatório detalhado'
            ],
            link: 'https://payment.ticto.app/O9D537C60'
          }
        ]
      },
      'curtidas': {
        id: 'curtidas',
        name: 'Curtidas',
        icon: 'ri-heart-line',
        packages: [
          {
            amount: '500',
            price: 'R$ 14,90',
            originalPrice: 'R$ 22,90',
            popular: false,
            features: ['Entrega em 4h', 'Curtidas reais', 'Garantia 15 dias'],
            link: 'https://payment.ticto.app/O7C032AB0'
          },
          {
            amount: '1.000',
            price: 'R$ 24,90',
            originalPrice: 'R$ 37,90',
            popular: true,
            features: ['Entrega em 8h', 'Curtidas reais', 'Garantia 30 dias'],
            link: 'https://payment.ticto.app/O5E5EC2D2'
          },
          {
            amount: '2.000',
            price: 'R$ 44,90',
            originalPrice: 'R$ 67,90',
            popular: false,
            features: ['Entrega em 12h', 'Curtidas reais', 'Garantia 30 dias'],
            link: 'https://payment.ticto.app/O5D9FD271'
          },
          {
            amount: '3.000',
            price: 'R$ 64,90',
            originalPrice: 'R$ 97,90',
            popular: false,
            features: ['Entrega em 24h', 'Curtidas reais', 'Garantia 45 dias'],
            link: 'https://payment.ticto.app/OAA0CE9DD'
          },
          {
            amount: '5.000',
            price: 'R$ 99,90',
            originalPrice: 'R$ 149,90',
            popular: false,
            features: ['Entrega em 24h', 'Curtidas reais', 'Garantia 45 dias'],
            link: 'https://payment.ticto.app/O186E6AD3'
          },
          {
            amount: '10.000',
            price: 'R$ 189,90',
            originalPrice: 'R$ 284,90',
            popular: false,
            features: ['Entrega em 48h', 'Curtidas reais', 'Garantia 60 dias'],
            link: 'https://payment.ticto.app/OD5CED2CB'
          }
        ]
      },
      'visualizacoes': {
        id: 'visualizacoes',
        name: 'Visualizações',
        icon: 'ri-eye-line',
        packages: [
          {
            amount: '500',
            price: 'R$ 14,90',
            originalPrice: 'R$ 22,90',
            popular: false,
            features: ['Entrega em 2h', 'Views reais', 'Garantia 15 dias'],
            link: 'https://payment.ticto.app/O760CD19C'
          },
          {
            amount: '2.000',
            price: 'R$ 54,90',
            originalPrice: 'R$ 82,90',
            popular: true,
            features: ['Entrega em 4h', 'Views reais', 'Garantia 30 dias'],
            link: 'https://payment.ticto.app/OF4302F3C'
          },
          {
            amount: '3.000',
            price: 'R$ 74,90',
            originalPrice: 'R$ 112,90',
            popular: false,
            features: ['Entrega em 8h', 'Views reais', 'Garantia 30 dias'],
            link: 'https://checkout.ticto.app/O49B6794F'
          },
          {
            amount: '5.000',
            price: 'R$ 114,90',
            originalPrice: 'R$ 172,90',
            popular: false,
            features: ['Entrega em 12h', 'Views reais', 'Garantia 45 dias'],
            link: 'https://payment.ticto.app/O0CA87F49'
          },
          {
            amount: '10.000',
            price: 'R$ 219,90',
            originalPrice: 'R$ 329,90',
            popular: false,
            features: ['Entrega em 24h', 'Views reais', 'Garantia 60 dias'],
            link: 'https://payment.ticto.app/O2FDA9185'
          }
        ]
      }
    },
    x: {
      'seguidores': {
        id: 'seguidores',
        name: 'Seguidores',
        icon: 'ri-user-add-line',
        packages: [
          {
            amount: '250',
            price: 'R$ 39,90',
            originalPrice: 'R$ 59,90',
            popular: false,
            features: ['Entrega em 24h', 'Seguidores reais', 'Garantia 30 dias'],
            link: 'https://payment.ticto.app/O212B88C5'
          },
          {
            amount: '500',
            price: 'R$ 69,90',
            originalPrice: 'R$ 104,90',
            popular: true,
            features: [
              'Entrega em 48h',
              'Seguidores reais',
              'Garantia 30 dias',
              'Suporte premium'
            ],
            link: 'https://payment.ticto.app/O18059C0C'
          },
          {
            amount: '1.000',
            price: 'R$ 119,90',
            originalPrice: 'R$ 179,90',
            popular: false,
            features: [
              'Entrega em 72h',
              'Seguidores reais',
              'Garantia 60 dias',
              'Suporte premium'
            ],
            link: 'https://payment.ticto.app/O7CF79304'
          },
          {
            amount: '2.000',
            price: 'R$ 239,90',
            originalPrice: 'R$ 359,90',
            popular: false,
            features: [
              'Entrega em 5 dias',
              'Seguidores reais',
              'Garantia 90 dias',
              'Suporte premium'
            ],
            link: 'https://payment.ticto.app/O043F8203'
          },
          {
            amount: '3.000',
            price: 'R$ 349,90',
            originalPrice: 'R$ 524,90',
            popular: false,
            features: [
              'Entrega em 7 dias',
              'Seguidores reais',
              'Garantia 120 dias',
              'Suporte premium'
            ],
            link: 'https://payment.ticto.app/O13450D46'
          },
          {
            amount: '5.000',
            price: 'R$ 569,90',
            originalPrice: 'R$ 854,90',
            popular: false,
            features: [
              'Entrega em 10 dias',
              'Seguidores reais',
              'Garantia 120 dias',
              'Suporte premium'
            ],
            link: 'https://payment.ticto.app/ODBDCD13A'
          }
        ]
      },
      'curtidas': {
        id: 'curtidas',
        name: 'Curtidas',
        icon: 'ri-heart-line',
        packages: [
          {
            amount: '500',
            price: 'R$ 19,90',
            originalPrice: 'R$ 29,90',
            popular: false,
            features: ['Entrega em 2h', 'Curtidas reais', 'Garantia 15 dias'],
            link: 'https://payment.ticto.app/O0E4C0207'
          },
          {
            amount: '1.000',
            price: 'R$ 34,90',
            originalPrice: 'R$ 52,90',
            popular: true,
            features: ['Entrega em 4h', 'Curtidas reais', 'Garantia 30 dias'],
            link: 'https://payment.ticto.app/OAB45BF67'
          },
          {
            amount: '2.000',
            price: 'R$ 64,90',
            originalPrice: 'R$ 97,90',
            popular: false,
            features: ['Entrega em 6h', 'Curtidas reais', 'Garantia 30 dias'],
            link: 'https://payment.ticto.app/O33AE663A'
          },
          {
            amount: '3.000',
            price: 'R$ 94,90',
            originalPrice: 'R$ 142,90',
            popular: false,
            features: ['Entrega em 12h', 'Curtidas reais', 'Garantia 45 dias'],
            link: 'https://payment.ticto.app/O33AE663A'
          },
          {
            amount: '5.000',
            price: 'R$ 149,90',
            originalPrice: 'R$ 224,90',
            popular: false,
            features: ['Entrega em 24h', 'Curtidas reais', 'Garantia 45 dias'],
            link: 'https://payment.ticto.app/O33AE663A'
          },
          {
            amount: '10.000',
            price: 'R$ 279,90',
            originalPrice: 'R$ 419,90',
            popular: false,
            features: ['Entrega em 48h', 'Curtidas reais', 'Garantia 60 dias'],
            link: 'https://payment.ticto.app/O33AE663A'
          }
        ]
      },
      'retweets': {
        id: 'retweets',
        name: 'Retweets',
        icon: 'ri-repeat-line',
        packages: [
          {
            amount: '500',
            price: 'R$ 9,90',
            originalPrice: 'R$ 14,90',
            popular: false,
            features: ['Entrega em 4h', 'Retweets reais', 'Garantia 15 dias'],
            link: 'https://payment.ticto.app/O7F0A0272'
          },
          {
            amount: '1.000',
            price: 'R$ 14,90',
            originalPrice: 'R$ 22,90',
            popular: true,
            features: ['Entrega em 6h', 'Retweets reais', 'Garantia 30 dias'],
            link: 'https://payment.ticto.app/O54A81316'
          },
          {
            amount: '2.000',
            price: 'R$ 27,90',
            originalPrice: 'R$ 41,90',
            popular: false,
            features: ['Entrega em 12h', 'Retweets reais', 'Garantia 30 dias'],
            link: 'https://payment.ticto.app/OF9877550'
          },
          {
            amount: '3.000',
            price: 'R$ 39,90',
            originalPrice: 'R$ 59,90',
            popular: false,
            features: ['Entrega em 24h', 'Retweets reais', 'Garantia 45 dias'],
            link: 'https://payment.ticto.app/O97F8C63D'
          },
          {
            amount: '5.000',
            price: 'R$ 64,90',
            originalPrice: 'R$ 97,90',
            popular: false,
            features: ['Entrega em 48h', 'Retweets reais', 'Garantia 45 dias'],
            link: 'https://payment.ticto.app/O71D46C65'
          },
          {
            amount: '10.000',
            price: 'R$ 119,90',
            originalPrice: 'R$ 179,90',
            popular: false,
            features: ['Entrega em 72h', 'Retweets reais', 'Garantia 60 dias'],
            link: 'https://dash.ticto.com.br/product/97815/offers'
          }
        ]
      }
    },
    kwai: {
      'seguidores': {
        id: 'seguidores',
        name: 'Seguidores',
        icon: 'ri-user-add-line',
        packages: [
          {
            amount: '500',
            price: 'R$ 19,90',
            originalPrice: 'R$ 29,90',
            popular: false,
            features: ['Entrega em 24h', 'Seguidores reais', 'Garantia 30 dias'],
            link: 'https://payment.ticto.app/OE34551FF'
          },
          {
            amount: '1.000',
            price: 'R$ 39,90',
            originalPrice: 'R$ 59,90',
            popular: true,
            features: [
              'Entrega em 24h',
              'Seguidores reais',
              'Garantia 30 dias',
              'Suporte premium'
            ],
            link: 'https://payment.ticto.app/OEA7507E9'
          },
          {
            amount: '2.000',
            price: 'R$ 74,90',
            originalPrice: 'R$ 112,90',
            popular: false,
            features: [
              'Entrega em 48h',
              'Seguidores reais',
              'Garantia 60 dias',
              'Suporte premium'
            ],
            link: 'https://payment.ticto.app/OB0B54C5A'
          },
          {
            amount: '3.000',
            price: 'R$ 99,90',
            originalPrice: 'R$ 149,90',
            popular: false,
            features: [
              'Entrega em 72h',
              'Seguidores reais',
              'Garantia 90 dias',
              'Suporte premium'
            ],
            link: 'https://payment.ticto.app/O66755A93'
          },
          {
            amount: '5.000',
            price: 'R$ 179,90',
            originalPrice: 'R$ 269,90',
            popular: false,
            features: [
              'Entrega em 5 dias',
              'Seguidores reais',
              'Garantia 90 dias',
              'Suporte premium'
            ],
            link: 'https://payment.ticto.app/O2FEE8AA0'
          },
          {
            amount: '10.000',
            price: 'R$ 329,90',
            originalPrice: 'R$ 494,90',
            popular: false,
            features: [
              'Entrega em 7 dias',
              'Seguidores reais',
              'Garantia 120 dias',
              'Suporte premium'
            ],
            link: 'https://payment.ticto.app/OB281E004'
          }
        ]
      }
    }
  };

  // Get network info
  const getNetworkInfo = (network: string) => {
    const networkMap = {
      instagram: {
        name: 'Instagram',
        color: 'purple',
        gradient: 'from-purple-500 to-pink-500',
        logo: 'https://static.readdy.ai/image/12a44ff2710182355bdc535a4ba11bd0/1942e4928ca69d9b556ebf0c12a3e7b1.png'
      },
      facebook: {
        name: 'Facebook',
        color: 'blue',
        gradient: 'from-blue-600 to-blue-700',
        logo: 'https://static.readdy.ai/image/12a44ff2710182355bdc535a4ba11bd0/e9bd28f0f7138e1454935cbbe5760d18.png'
      },
      tiktok: {
        name: 'TikTok',
        color: 'gray',
        gradient: 'from-gray-900 to-red-600',
        logo: 'https://static.readdy.ai/image/12a44ff2710182355bdc535a4ba11bd0/423e7c2fd7d1d05359ab3661c74570ae.png'
      },
      youtube: {
        name: 'YouTube',
        color: 'red',
        gradient: 'from-red-600 to-red-700',
        logo: 'https://static.readdy.ai/image/12a44ff2710182355bdc535a4ba11bd0/d51361594437d76bf94703caa76581bc.png'
      },
      x: {
        name: 'X (Twitter)',
        color: 'gray',
        gradient: 'from-gray-800 to-gray-900',
        logo: null
      },
      kwai: {
        name: 'Kwai',
        color: 'orange',
        gradient: 'from-orange-500 to-orange-600',
        logo: 'https://static.readdy.ai/image/12a44ff2710182355bdc535a4ba11bd0/a48a96e0421bbbe593d799dd9e35c24c.png'
      }
    };
    return networkMap[network] || networkMap.instagram;
  };

  // Update service type for specific network
  const updateServiceType = (network: string, serviceType: string) => {
    setActiveServiceTypes(prev => ({
      ...prev,
      [network]: serviceType
    }));
  };

  // Render packages for a specific network and service type
  const renderPackages = (network: string, serviceType: string) => {
    const serviceData = serviceTypes[network]?.[serviceType];
    if (!serviceData) return null;

    const networkInfo = getNetworkInfo(network);

    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6 mb-6 sm:mb-8">
        {serviceData.packages.map((pkg: any) => (
          <div
            key={`${network}-${serviceType}-${pkg.amount}`}
            className={`relative bg-white rounded-xl sm:rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border-2 ${
              pkg.popular ? `border-${networkInfo.color}-400 transform scale-105` : 'border-gray-100'
            }`}
          >
            {pkg.popular && (
              <div className={`absolute top-0 left-0 right-0 bg-gradient-to-r ${networkInfo.gradient} text-white text-center py-1.5 sm:py-2 font-bold text-xs sm:text-sm`}>
                POPULAR
              </div>
            )}

            <div className={`p-4 sm:p-6 ${pkg.popular ? 'pt-8 sm:pt-12' : ''}`}>
              {/* Header */}
              <div className="flex items-center space-x-2 sm:space-x-3 mb-3 sm:mb-4">
                <div className={`w-12 h-12 sm:w-16 sm:h-16 rounded-full bg-gradient-to-r ${networkInfo.gradient} flex items-center justify-center`}>
                  {networkInfo.logo ? (
                    <img
                      src={networkInfo.logo}
                      alt={`${networkInfo.name} Logo`}
                      className="w-8 h-8 sm:w-12 sm:h-12 object-contain"
                    />
                  ) : (
                    <i className="ri-twitter-x-fill text-white text-lg sm:text-2xl"></i>
                  )}
                </div>
                <div>
                  <h4 className="text-base sm:text-lg font-bold text-gray-900">{serviceData.name}</h4>
                  <p className="text-xs sm:text-sm text-gray-600">{networkInfo.name}</p>
                </div>
              </div>

              {/* Quantity */}
              <div className="text-center mb-3 sm:mb-4">
                <div className={`text-xl sm:text-2xl font-bold text-${networkInfo.color}-600 mb-1`}>{pkg.amount}</div>
                <div className="text-gray-600 text-xs sm:text-sm">{serviceData.name}</div>
              </div>

              {/* Price */}
              <div className="text-center mb-4 sm:mb-6">
                <div className="text-lg sm:text-xl font-bold text-gray-900 mb-1">{pkg.price}</div>
                <div className="text-gray-500 line-through text-xs sm:text-sm">{pkg.originalPrice}</div>
              </div>

              {/* Features */}
              <ul className="space-y-1.5 sm:space-y-2 mb-4 sm:mb-6">
                {pkg.features.map((feature: string, idx: number) => (
                  <li key={idx} className="flex items-center text-xs text-gray-700">
                    <i className="ri-check-line text-green-500 mr-1.5 sm:mr-2 text-sm"></i>
                    {feature}
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <Button
                href={pkg.link}
                variant="primary"
                className={`w-full bg-gradient-to-r ${networkInfo.gradient} hover:opacity-90 text-white font-bold py-2.5 sm:py-3 px-3 sm:px-4 rounded-lg sm:rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl whitespace-nowrap cursor-pointer text-xs sm:text-sm`}
              >
                Comprar Agora
              </Button>

              {/* Security Badges */}
              <div className="flex justify-center space-x-2 sm:space-x-3 mt-3 sm:mt-4 text-xs text-gray-500">
                <div className="flex items-center">
                  <i className="ri-shield-check-line mr-1"></i>Seguro
                </div>
                <div className="flex items-center">
                  <i className="ri-time-line mr-1"></i>Rápido
                </div>
                <div className="flex items-center">
                  <i className="ri-customer-service-line mr-1"></i>Suporte
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  };

  // Render custom package section for each network
  const renderCustomPackageSection = (network: string) => {
    const networkInfo = getNetworkInfo(network);
    
    return (
      <div className="bg-gradient-to-r from-sky-50 to-blue-50 border-2 border-sky-200 rounded-xl sm:rounded-2xl p-6 sm:p-8 text-center">
        <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-3 sm:mb-4 px-2">
          Quer um Pacote Personalizado para {networkInfo.name}?
        </h3>
        <p className="text-sm sm:text-base text-gray-600 mb-4 sm:mb-6 px-2">
          Não encontrou o que procurava no {networkInfo.name}? Entre em contato conosco e criaremos um pacote especial para suas necessidades
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <Button
            href="https://wa.me/5575991413321?text=Olá! Vi os pacotes no site e gostaria de fazer um pedido ou tirar algumas dúvidas. Podem me atender?"
            variant="primary"
            className="inline-flex items-center px-4 sm:px-6 py-2.5 sm:py-3 bg-gradient-to-r from-green-500 to-green-600 hover:opacity-90 text-white font-bold rounded-lg sm:rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl whitespace-nowrap cursor-pointer text-sm sm:text-base"
          >
            <i className="ri-whatsapp-line mr-2"></i>
            Falar no WhatsApp
          </Button>
        </div>
      </div>
    );
  };

  // Render network section
  const renderNetworkSection = (network: string) => {
    const networkInfo = getNetworkInfo(network);
    const availableServiceTypes = Object.keys(serviceTypes[network] || {});
    const currentServiceType = activeServiceTypes[network];

    return (
      <div key={network} id={`packages-${network}`} className="mb-12 sm:mb-16">
        {/* Network Header */}
        <div className="text-center mb-6 sm:mb-8">
          <div className="flex items-center justify-center space-x-3 sm:space-x-4 mb-3 sm:mb-4">
            <div className={`w-12 h-12 sm:w-16 sm:h-16 rounded-full bg-gradient-to-r ${networkInfo.gradient} flex items-center justify-center`}>
              {networkInfo.logo ? (
                <img
                  src={networkInfo.logo}
                  alt={`${networkInfo.name} Logo`}
                  className="w-8 h-8 sm:w-12 sm:h-12 object-contain"
                />
              ) : (
                <i className="ri-twitter-x-fill text-white text-lg sm:text-2xl"></i>
              )}
            </div>
            <h3 className="text-2xl sm:text-3xl font-bold text-gray-900">{networkInfo.name}</h3>
          </div>
        </div>

        {/* Service Type Tabs */}
        <div className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-6 sm:mb-8 px-2">
          {availableServiceTypes.map((serviceType) => {
            const serviceData = serviceTypes[network][serviceType];
            return (
              <button
                key={serviceType}
                onClick={() => updateServiceType(network, serviceType)}
                className={`flex items-center px-3 sm:px-4 py-2 rounded-full font-medium transition-all duration-300 text-sm sm:text-base ${
                  currentServiceType === serviceType
                    ? `bg-gradient-to-r ${networkInfo.gradient} text-white shadow-md`
                    : 'bg-white text-gray-600 hover:bg-gray-50 border border-gray-200'
                }`}
              >
                <i className={`${serviceData.icon} mr-1.5 sm:mr-2`}></i>
                {serviceData.name}
              </button>
            );
          })}
        </div>

        {/* Packages Display */}
        {renderPackages(network, currentServiceType)}

        {/* Custom Package Section */}
        <div className="bg-gradient-to-r from-sky-50 to-blue-50 border-2 border-sky-200 rounded-xl sm:rounded-2xl p-6 sm:p-8 text-center">
          <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-3 sm:mb-4 px-2">
            Quer um Pacote Personalizado para {networkInfo.name}?
          </h3>
          <p className="text-sm sm:text-base text-gray-600 mb-4 sm:mb-6 px-2">
            Não encontrou o que procurava no {networkInfo.name}? Entre em contato conosco e criaremos um pacote especial para suas necessidades
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button
              href="https://wa.me/5575991413321?text=Olá! Vi os pacotes no site e gostaria de um pacote personalizado. Podem me ajudar a criar algo específico para minhas necessidades?"
              variant="primary"
              className="inline-flex items-center px-4 sm:px-6 py-2.5 sm:py-3 bg-gradient-to-r from-green-500 to-green-600 hover:opacity-90 text-white font-bold rounded-lg sm:rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl whitespace-nowrap cursor-pointer text-sm sm:text-base"
            >
              <i className="ri-whatsapp-line mr-2"></i>
              Falar no WhatsApp
            </Button>
          </div>
        </div>
      </div>
    );
  };

  return (
    <section id="pacotes" className="py-12 sm:py-16 lg:py-20 bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-3 sm:mb-4">
            Nossos{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-500 to-blue-600">
              Pacotes
            </span>
          </h2>
          <p className="text-lg sm:text-xl text-gray-600 mb-3 sm:mb-4 px-2">
            Escolha sua rede social e veja nossos pacotes especiais
          </p>
          <p className="text-base sm:text-lg font-semibold text-sky-600 px-2">
            "Veja todos os valores e escolha o melhor para você!"
          </p>
        </div>

        {/* All Networks Sections */}
        {Object.keys(serviceTypes).map((network) => renderNetworkSection(network))}

        {/* Final CTA Section */}
        <div className="bg-gradient-to-r from-sky-50 to-blue-50 border-2 border-sky-200 rounded-xl sm:rounded-2xl p-6 sm:p-8 text-center">
          <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3 sm:mb-4 px-2">
            Pronto para Dominar as Redes Sociais?
          </h3>
          <p className="text-lg sm:text-xl text-gray-600 mb-4 sm:mb-6 px-2">
            Escolha qualquer pacote e comece a crescer hoje mesmo com nossos serviços especiais
          </p>
          <div className="flex flex-wrap justify-center gap-3 sm:gap-4 mb-4 sm:mb-6">
            <div className="flex items-center bg-white rounded-full px-3 sm:px-4 py-2 shadow-md">
              <i className="ri-shield-check-line text-green-500 mr-2"></i>
              <span className="text-xs sm:text-sm font-semibold text-gray-700">100% Seguro</span>
            </div>
            <div className="flex items-center bg-white rounded-full px-3 sm:px-4 py-2 shadow-md">
              <i className="ri-time-line text-blue-500 mr-2"></i>
              <span className="text-xs sm:text-sm font-semibold text-gray-700">Entrega Rápida</span>
            </div>
            <div className="flex items-center bg-white rounded-full px-3 sm:px-4 py-2 shadow-md">
              <i className="ri-customer-service-line text-sky-500 mr-2"></i>
              <span className="text-xs sm:text-sm font-semibold text-gray-700">Suporte 24/7</span>
            </div>
          </div>

          <Button
            onClick={() => {
              const element = document.getElementById('pacotes');
              if (element) {
                element.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }
            }}
            variant="primary"
            size="lg"
            className="inline-flex items-center px-6 sm:px-8 py-3 sm:py-4 bg-gradient-to-r from-sky-500 to-blue-600 hover:opacity-90 text-white font-bold rounded-lg sm:rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl whitespace-nowrap cursor-pointer text-sm sm:text-base"
          >
            <i className="ri-rocket-line mr-2"></i>Começar Agora
          </Button>
        </div>
      </div>
    </section>
  );
}

import { Round, Match } from './types';

export const leftBracketData: Round[] = [
  {
    title: '預賽',
    matches: [
      {
        id: 1,
        teams: [
          { name: '參賽者 1', logo: 'jdg', score: 3 },
          { name: '參賽者 2', logo: 'rogue', score: 1 },
        ],
      },
      {
        id: 2,
        teams: [
          { name: '參賽者 3', logo: 't1', score: 0 },
          { name: '參賽者 4', logo: 'rng', score: 3 },
        ],
      },
      {
        id: 3,
        teams: [
          { name: '參賽者 5', logo: 'geng', score: 3 },
          { name: '參賽者 6', logo: 'dwg', score: 2 },
        ],
      },
      {
        id: 4,
        teams: [
          { name: '參賽者 7', logo: 'drx', score: 2 },
          { name: '參賽者 8', logo: 'edg', score: 3 },
        ],
      },
    ],
  },
  {
    title: '八強賽',
    matches: [
      {
        id: 9,
        teams: [
          { name: '參賽者 1', logo: 'jdg', score: 3 },
          { name: '參賽者 4', logo: 'rng', score: 0 },
        ],
      },
      {
        id: 10,
        teams: [
          { name: '參賽者 5', logo: 'geng', score: 3 },
          { name: '參賽者 8', logo: 'edg', score: 2 },
        ],
      },
    ],
  },
  {
    title: '四強賽',
    matches: [
      {
        id: 13,
        teams: [
          { name: '參賽者 1', logo: 'jdg', score: 1 },
          { name: '參賽者 5', logo: 'geng', score: 3 },
        ],
      },
    ],
  },
];

export const rightBracketData: Round[] = [
    {
      title: '預賽',
      matches: [
        {
          id: 5,
          teams: [
            { name: '參賽者 9', logo: 'jdg', score: 3 },
            { name: '參賽者 10', logo: 'rogue', score: 0 },
          ],
        },
        {
          id: 6,
          teams: [
            { name: '參賽者 11', logo: 't1', score: 3 },
            { name: '參賽者 12', logo: 'rng', score: 1 },
          ],
        },
        {
          id: 7,
          teams: [
            { name: '參賽者 13', logo: 'geng', score: 1 },
            { name: '參賽者 14', logo: 'dwg', score: 3 },
          ],
        },
        {
          id: 8,
          teams: [
            { name: '參賽者 15', logo: 'drx', score: 3 },
            { name: '參賽者 16', logo: 'edg', score: 0 },
          ],
        },
      ],
    },
    {
      title: '八強賽',
      matches: [
        {
          id: 11,
          teams: [
            { name: '參賽者 9', logo: 'jdg', score: 1 },
            { name: '參賽者 11', logo: 't1', score: 3 },
          ],
        },
        {
          id: 12,
          teams: [
            { name: '參賽者 14', logo: 'dwg', score: 0 },
            { name: '參賽者 15', logo: 'drx', score: 3 },
          ],
        },
      ],
    },
    {
      title: '四強賽',
      matches: [
        {
          id: 14,
          teams: [
            { name: '參賽者 11', logo: 't1', score: 2 },
            { name: '參賽者 15', logo: 'drx', score: 3 },
          ],
        },
      ],
    },
  ];

export const finalMatch: Match = {
  id: 15,
  teams: [
    { name: '參賽者 5', logo: 'geng', score: 2 }, // Winner of left bracket
    { name: '參賽者 15', logo: 'drx', score: 3 }, // Winner of right bracket
  ],
};

export const thirdPlaceMatch: Match = {
  id: 16,
  teams: [
    { name: '參賽者 1', logo: 'jdg', score: 3 }, // Loser of left semifinal
    { name: '參賽者 11', logo: 't1', score: 1 }, // Loser of right semifinal
  ],
};
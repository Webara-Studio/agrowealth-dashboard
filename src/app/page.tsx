'use client'

import { useState } from 'react'

// ── Types ─────────────────────────────────────────────────────────────────

interface DashboardData {
  treasuryBalance: number
  totalFarmers: number
  totalInvestors: number
  totalVolumeKg: number
  currentEpoch: number
  lastDistribution: string | null
  membership: {
    farmer: boolean
    investor: boolean
    offTaker: boolean
    vestingEnd: number
  }
  distributions: DistributionEntry[]
  supplyChain: SupplyChainEntry[]
  treasuryTx: TreasuryTx[]
}

interface DistributionEntry {
  epoch: number
  date: string
  totalAmount: number
  claimed: boolean
  amount: number
}

interface SupplyChainEntry {
  id: number
  type: string
  farmer: string
  amount: number
  verified: boolean
  date: string
}

interface TreasuryTx {
  id: number
  to: string
  amount: number
  approvals: number
  executed: boolean
  date: string
}

// ── Mock Data ─────────────────────────────────────────────────────────────

const mockData: DashboardData = {
  treasuryBalance: 247500,
  totalFarmers: 1024,
  totalInvestors: 87,
  totalVolumeKg: 3420000,
  currentEpoch: 3,
  lastDistribution: '2026-06-15',
  membership: {
    farmer: false,
    investor: true,
    offTaker: false,
    vestingEnd: 0,
  },
  distributions: [
    { epoch: 3, date: '2026-06-15', totalAmount: 125000, claimed: false, amount: 1434 },
    { epoch: 2, date: '2026-05-15', totalAmount: 98000, claimed: true, amount: 1121 },
    { epoch: 1, date: '2026-04-15', totalAmount: 76000, claimed: true, amount: 869 },
  ],
  supplyChain: [
    { id: 1, type: 'Delivery', farmer: '0x7a3...f2d1', amount: 35000, verified: true, date: '2026-06-18' },
    { id: 2, type: 'Harvest', farmer: '0x9b1...a4e3', amount: 42000, verified: true, date: '2026-06-17' },
    { id: 3, type: 'Delivery', farmer: '0x3f8...c7b2', amount: 28000, verified: true, date: '2026-06-16' },
    { id: 4, type: 'Harvest', farmer: '0x5d2...e9a1', amount: 51000, verified: false, date: '2026-06-15' },
    { id: 5, type: 'Delivery', farmer: '0x1c4...b8f3', amount: 33000, verified: true, date: '2026-06-14' },
  ],
  treasuryTx: [
    { id: 1, to: 'Off-taker Payment', amount: 45000, approvals: 3, executed: true, date: '2026-06-18' },
    { id: 2, to: 'Logistics (Trucking)', amount: 12000, approvals: 3, executed: true, date: '2026-06-17' },
    { id: 3, to: 'Farmer Payments', amount: 78000, approvals: 2, executed: false, date: '2026-06-16' },
    { id: 4, to: 'Equipment Purchase', amount: 25000, approvals: 3, executed: true, date: '2026-06-14' },
  ],
}

// ── Components ────────────────────────────────────────────────────────────

function StatCard({ label, value, sub }: { label: string; value: string; sub?: string }) {
  return (
    <div className="card">
      <div className="stat-label">{label}</div>
      <div className="stat-value mt-1">{value}</div>
      {sub && <div className="text-xs text-royal-300 mt-1">{sub}</div>}
    </div>
  )
}

function WalletButton() {
  const [connected, setConnected] = useState(false)
  const [address, setAddress] = useState('')

  const connect = () => {
    setConnected(true)
    setAddress('0x7a3...f2d1')
  }

  return (
    <button
      onClick={connect}
      className={connected
        ? 'bg-royal-800 border border-royal-600 text-royal-200 px-3 py-1.5 rounded-lg text-sm'
        : 'btn-gold text-sm'
      }
    >
      {connected ? address : 'Connect Wallet'}
    </button>
  )
}

function Header() {
  return (
    <header className="border-b border-royal-800/50 bg-royal-950/80 backdrop-blur-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-gold-500 rounded-lg flex items-center justify-center text-royal-950 font-bold text-sm">
            A
          </div>
          <div>
            <div className="font-semibold text-white text-sm">Agrowealth DAO</div>
            <div className="text-xs text-royal-300">Cooperative Transparency Portal</div>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <a href="#dashboard" className="text-sm text-royal-200 hover:text-white">Dashboard</a>
          <a href="#supply" className="text-sm text-royal-200 hover:text-white">Supply Chain</a>
          <a href="#treasury" className="text-sm text-royal-200 hover:text-white">Treasury</a>
          <a href="#distributions" className="text-sm text-royal-200 hover:text-white">Distributions</a>
          <WalletButton />
        </div>
      </div>
    </header>
  )
}

function HeroSection({ data }: { data: DashboardData }) {
  return (
    <section className="py-12 text-center">
      <h1 className="text-4xl font-bold text-white mb-2">
        On-Chain Cooperative Transparency
      </h1>
      <p className="text-royal-200 max-w-2xl mx-auto">
        Every naira, every harvest, every distribution — verified on-chain.
        Agrowealth Cooperative Society Limited brings radical transparency to African agriculture.
      </p>
      <div className="flex justify-center gap-4 mt-6">
        <a href="#dashboard" className="btn-primary">View Dashboard</a>
        <a href="#join" className="btn-gold">Join as Investor</a>
      </div>
    </section>
  )
}

function DashboardSection({ data }: { data: DashboardData }) {
  return (
    <section id="dashboard" className="py-8">
      <h2 className="text-xl font-semibold text-white mb-4">Cooperative Overview</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          label="Treasury Balance"
          value={`$${data.treasuryBalance.toLocaleString()}`}
          sub="USDC on Base L2"
        />
        <StatCard
          label="Verified Farmers"
          value={data.totalFarmers.toLocaleString()}
          sub="Benue, Niger, Nasarawa"
        />
        <StatCard
          label="Active Investors"
          value={data.totalInvestors.toString()}
          sub={`${data.currentEpoch} distribution epochs`}
        />
        <StatCard
          label="Total Volume"
          value={`${(data.totalVolumeKg / 1000).toFixed(0)}t`}
          sub="Cassava delivered (YTD)"
        />
      </div>
    </section>
  )
}

function SupplyChainSection({ entries }: { entries: SupplyChainEntry[] }) {
  return (
    <section id="supply" className="py-8">
      <h2 className="text-xl font-semibold text-white mb-4">Supply Chain Activity</h2>
      <div className="card overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-royal-300 border-b border-royal-700/30">
              <th className="pb-3 font-medium">Type</th>
              <th className="pb-3 font-medium">Farmer</th>
              <th className="pb-3 font-medium">Amount</th>
              <th className="pb-3 font-medium">Status</th>
              <th className="pb-3 font-medium">Date</th>
            </tr>
          </thead>
          <tbody>
            {entries.map((entry) => (
              <tr key={entry.id} className="border-b border-royal-800/30">
                <td className="py-3">
                  <span className={`px-2 py-0.5 rounded text-xs font-medium ${
                    entry.type === 'Delivery'
                      ? 'bg-green-900/40 text-green-400'
                      : 'bg-blue-900/40 text-blue-400'
                  }`}>
                    {entry.type}
                  </span>
                </td>
                <td className="py-3 font-mono text-royal-200">{entry.farmer}</td>
                <td className="py-3 text-white">{entry.amount.toLocaleString()} kg</td>
                <td className="py-3">
                  {entry.verified ? (
                    <span className="text-green-400 text-xs flex items-center gap-1">
                      <span className="w-1.5 h-1.5 bg-green-400 rounded-full"></span>
                      Verified
                    </span>
                  ) : (
                    <span className="text-yellow-400 text-xs flex items-center gap-1">
                      <span className="w-1.5 h-1.5 bg-yellow-400 rounded-full"></span>
                      Pending
                    </span>
                  )}
                </td>
                <td className="py-3 text-royal-300">{entry.date}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}

function TreasurySection({ txs }: { txs: TreasuryTx[] }) {
  return (
    <section id="treasury" className="py-8">
      <h2 className="text-xl font-semibold text-white mb-4">Treasury Transactions</h2>
      <p className="text-sm text-royal-300 mb-4">
        3-of-5 multi-sig required. 48-hour timelock on transactions above $5,000.
      </p>
      <div className="card overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-royal-300 border-b border-royal-700/30">
              <th className="pb-3 font-medium">Recipient</th>
              <th className="pb-3 font-medium">Amount</th>
              <th className="pb-3 font-medium">Approvals</th>
              <th className="pb-3 font-medium">Status</th>
              <th className="pb-3 font-medium">Date</th>
            </tr>
          </thead>
          <tbody>
            {txs.map((tx) => (
              <tr key={tx.id} className="border-b border-royal-800/30">
                <td className="py-3 text-white">{tx.to}</td>
                <td className="py-3 text-white font-medium">${tx.amount.toLocaleString()}</td>
                <td className="py-3">
                  <span className={`px-2 py-0.5 rounded text-xs ${
                    tx.approvals >= 3
                      ? 'bg-green-900/40 text-green-400'
                      : 'bg-yellow-900/40 text-yellow-400'
                  }`}>
                    {tx.approvals}/5
                  </span>
                </td>
                <td className="py-3">
                  {tx.executed ? (
                    <span className="text-green-400 text-xs">Executed</span>
                  ) : (
                    <span className="text-yellow-400 text-xs">Pending</span>
                  )}
                </td>
                <td className="py-3 text-royal-300">{tx.date}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}

function DistributionsSection({ data }: { data: DashboardData }) {
  return (
    <section id="distributions" className="py-8">
      <h2 className="text-xl font-semibold text-white mb-4">Profit Distributions</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        {data.distributions.map((dist) => (
          <div key={dist.epoch} className="card">
            <div className="stat-label">Epoch {dist.epoch}</div>
            <div className="stat-value mt-1">${dist.amount.toLocaleString()}</div>
            <div className="text-xs text-royal-300 mt-1">
              Total pool: ${dist.totalAmount.toLocaleString()}
            </div>
            <div className="mt-3">
              {dist.claimed ? (
                <span className="text-green-400 text-xs bg-green-900/30 px-2 py-1 rounded">
                  Claimed
                </span>
              ) : (
                <button className="btn-primary text-xs w-full">Claim</button>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

function MembershipBadge({ membership }: { membership: DashboardData['membership'] }) {
  if (membership.investor) {
    return (
      <span className="inline-flex items-center gap-1.5 bg-royal-600/30 border border-royal-500/40 text-royal-100 px-3 py-1.5 rounded-full text-xs font-medium">
        <span className="w-2 h-2 bg-gold-400 rounded-full"></span>
        Investor Member
      </span>
    )
  }
  if (membership.farmer) {
    return (
      <span className="inline-flex items-center gap-1.5 bg-green-900/30 border border-green-500/40 text-green-300 px-3 py-1.5 rounded-full text-xs font-medium">
        <span className="w-2 h-2 bg-green-400 rounded-full"></span>
        Farmer Member
      </span>
    )
  }
  return null
}

function Footer() {
  return (
    <footer className="border-t border-royal-800/50 py-8 mt-12">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="text-sm text-royal-300">
          Agrowealth Cooperative Society Limited — Benue State, Nigeria
        </div>
        <div className="flex gap-6 text-xs text-royal-400">
          <span>Smart Contracts: Base L2</span>
          <span>•</span>
          <span>Audited & Verified</span>
          <span>•</span>
          <span>agrowealth.coop</span>
        </div>
      </div>
    </footer>
  )
}

// ── Main Page ─────────────────────────────────────────────────────────────

export default function Home() {
  const data = mockData

  return (
    <div className="min-h-screen">
      <Header />
      <main className="max-w-7xl mx-auto px-6">
        <HeroSection data={data} />
        <DashboardSection data={data} />
        <SupplyChainSection entries={data.supplyChain} />
        <TreasurySection txs={data.treasuryTx} />
        <DistributionsSection data={data} />
      </main>
      <Footer />
    </div>
  )
}

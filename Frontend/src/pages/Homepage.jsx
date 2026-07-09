import { useEffect, useState } from 'react';
import { NavLink } from 'react-router'; // Fixed import
import { useDispatch, useSelector } from 'react-redux';
import axiosClient from '../utils/axiosClient';
import { logoutUser } from '../authSlice';

function Homepage() {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const [problems, setProblems] = useState([]);
  const [solvedProblems, setSolvedProblems] = useState([]);
  const [filters, setFilters] = useState({
    difficulty: 'all',
    tag: 'all',
    status: 'all'
  });

  useEffect(() => {
    const fetchProblems = async () => {
      try {
        const { data } = await axiosClient.get('/problem/getAllProblem');
        setProblems(data);
      } catch (error) {
        console.error('Error fetching problems:', error);
      }
    };

    const fetchSolvedProblems = async () => {
      try {
        const { data } = await axiosClient.get('/problem/problemSolvedByUser');
        setSolvedProblems(data);
      } catch (error) {
        console.error('Error fetching solved problems:', error);
      }
    };

    fetchProblems();
    if (user) fetchSolvedProblems();
  }, [user]);

  const handleLogout = () => {
    dispatch(logoutUser());
    setSolvedProblems([]); // Clear solved problems on logout
  };

  const filteredProblems = problems.filter(problem => {
    const difficultyMatch = filters.difficulty === 'all' || problem.difficulty === filters.difficulty;
    const tagMatch = filters.tag === 'all' || problem.tags === filters.tag;
    const statusMatch = filters.status === 'all' ||
      solvedProblems.some(sp => sp._id === problem._id);
    return difficultyMatch && tagMatch && statusMatch;
  });

  const totalCount = problems.length;
  const solvedCount = solvedProblems.length;
  const solvedPct = totalCount > 0 ? Math.round((solvedCount / totalCount) * 100) : 0;
  const easyTotal = problems.filter(p => p.difficulty === 'easy').length;
  const mediumTotal = problems.filter(p => p.difficulty === 'medium').length;
  const hardTotal = problems.filter(p => p.difficulty === 'hard').length;

  return (
    <div className="min-h-screen bg-base-200">
      {/* Navigation Bar */}
      <nav className="navbar bg-base-100/80 backdrop-blur-md border-b border-base-300 px-4 sticky top-0 z-30">
        <div className="flex-1">
          <NavLink to="/" className="btn btn-ghost text-xl font-display normal-case tracking-tight">
            <span className="text-primary">&lt;</span>CodeForge<span className="text-primary">/&gt;</span>
          </NavLink>
        </div>
        <div className="flex-none gap-4">
          <div className="dropdown dropdown-end">
            <div tabIndex={0} className="btn btn-ghost gap-2">
              <span className="avatar placeholder">
                <span className="bg-primary text-primary-content rounded-full w-8 h-8 font-display">
                  {user?.firstName?.charAt(0)?.toUpperCase() || 'U'}
                </span>
              </span>
              {user?.firstName}
            </div>
            <ul className="mt-3 p-2 shadow-lg menu menu-sm dropdown-content bg-base-100 border border-base-300 rounded-box w-52">
              <li><button onClick={handleLogout}>Logout</button></li>
              {user.role == 'admin' && <li><NavLink to="/admin">Admin</NavLink></li>}
            </ul>
          </div>
        </div>
      </nav>

      {/* Hero / Stats */}
      <div className="border-b border-base-300 bg-gradient-to-b from-base-100 to-base-200">
        <div className="container mx-auto px-4 py-8">
          <h1 className="font-display text-3xl md:text-4xl font-bold mb-1">
            Welcome back, <span className="text-primary">{user?.firstName}</span>
          </h1>
          <p className="text-base-content/60 mb-6">Pick a problem, write some code, ship a solution.</p>

          <div className="stats stats-vertical sm:stats-horizontal shadow-xl bg-base-100 border border-base-300 w-full">
            <div className="stat">
              <div className="stat-title">Solved</div>
              <div className="stat-value text-primary">{solvedCount}<span className="text-lg text-base-content/40">/{totalCount}</span></div>
              <div className="stat-desc">
                <progress className="progress progress-primary w-full mt-1" value={solvedPct} max="100"></progress>
              </div>
            </div>
            <div className="stat">
              <div className="stat-title">Easy</div>
              <div className="stat-value text-success text-2xl">{easyTotal}</div>
              <div className="stat-desc">problems available</div>
            </div>
            <div className="stat">
              <div className="stat-title">Medium</div>
              <div className="stat-value text-warning text-2xl">{mediumTotal}</div>
              <div className="stat-desc">problems available</div>
            </div>
            <div className="stat">
              <div className="stat-title">Hard</div>
              <div className="stat-value text-error text-2xl">{hardTotal}</div>
              <div className="stat-desc">problems available</div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto p-4">
        {/* Filters */}
        <div className="flex flex-wrap items-center gap-3 my-6">
          <span className="text-sm font-semibold text-base-content/50 uppercase tracking-wide font-mono">Filter</span>

          <select
            className="select select-bordered select-sm"
            value={filters.status}
            onChange={(e) => setFilters({ ...filters, status: e.target.value })}
          >
            <option value="all">All Problems</option>
            <option value="solved">Solved Problems</option>
          </select>

          <select
            className="select select-bordered select-sm"
            value={filters.difficulty}
            onChange={(e) => setFilters({ ...filters, difficulty: e.target.value })}
          >
            <option value="all">All Difficulties</option>
            <option value="easy">Easy</option>
            <option value="medium">Medium</option>
            <option value="hard">Hard</option>
          </select>

          <select
            className="select select-bordered select-sm"
            value={filters.tag}
            onChange={(e) => setFilters({ ...filters, tag: e.target.value })}
          >
            <option value="all">All Tags</option>
            <option value="array">Array</option>
            <option value="linkedList">Linked List</option>
            <option value="graph">Graph</option>
            <option value="dp">DP</option>
          </select>

          <span className="ml-auto text-sm text-base-content/50 font-mono">{filteredProblems.length} shown</span>
        </div>

        {/* Problems List */}
        <div className="grid gap-3">
          {filteredProblems.map((problem, idx) => {
            const isSolved = solvedProblems.some(sp => sp._id === problem._id);
            return (
              <div
                key={problem._id}
                className={`group card card-side bg-base-100 border border-base-300 hover:border-primary/50 hover:shadow-lg transition-all duration-200 animate-fade-in border-l-4 ${getDifficultyBorderColor(problem.difficulty)}`}
                style={{ animationDelay: `${idx * 25}ms` }}
              >
                <div className="card-body py-4">
                  <div className="flex items-center justify-between gap-4">
                    <h2 className="card-title text-base">
                      <span className="text-base-content/30 font-mono text-sm">{String(idx + 1).padStart(2, '0')}</span>
                      <NavLink to={`/problem/${problem._id}`} className="group-hover:text-primary transition-colors">
                        {problem.title}
                      </NavLink>
                    </h2>
                    {isSolved && (
                      <div className="badge badge-success gap-1 badge-outline">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5" viewBox="0 0 20 20" fill="currentColor">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                        Solved
                      </div>
                    )}
                  </div>

                  <div className="flex gap-2">
                    <div className={`badge badge-sm ${getDifficultyBadgeColor(problem.difficulty)}`}>
                      {problem.difficulty}
                    </div>
                    <div className="badge badge-sm badge-ghost font-mono">
                      {problem.tags}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}

          {filteredProblems.length === 0 && (
            <div className="text-center py-16 text-base-content/50">
              <p className="font-mono text-sm">No problems match these filters.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

const getDifficultyBadgeColor = (difficulty) => {
  switch (difficulty.toLowerCase()) {
    case 'easy': return 'badge-success';
    case 'medium': return 'badge-warning';
    case 'hard': return 'badge-error';
    default: return 'badge-neutral';
  }
};

const getDifficultyBorderColor = (difficulty) => {
  switch (difficulty.toLowerCase()) {
    case 'easy': return 'border-l-success';
    case 'medium': return 'border-l-warning';
    case 'hard': return 'border-l-error';
    default: return 'border-l-neutral';
  }
};

export default Homepage;
